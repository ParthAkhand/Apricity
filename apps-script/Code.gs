/**
 * Apricity Digital website forms -> this Google Sheet.
 * Paste into Extensions > Apps Script of the sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). The site POSTs JSON as text/plain to the /exec URL.
 *
 * Body: { form: "enquiry" | "career", ...fields }. Career resumes arrive as
 * { resume: { name, type, data } } with data in base64; they are saved privately to Drive.
 */

var NOTIFY_EMAIL = "info@apricitydigital.in"; // set to "" to turn off the email alert
var RESUME_FOLDER = "Apricity Career Resumes"; // Drive folder, created on first upload
var MAX_FILE_BYTES = 5 * 1024 * 1024;
var FILE_TYPES = ["pdf", "doc", "docx", "jpg", "jpeg", "png"];

var SHEETS = {
  enquiry: {
    name: "Enquiries",
    headers: ["Timestamp", "Name", "Email", "Organisation", "Role", "Phone", "Product interest", "Message", "Source", "Status"],
  },
  career: {
    name: "Career Applications",
    headers: ["Timestamp", "First name", "Last name", "Email", "Phone", "About", "Resume", "Status"],
  },
};

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    // Honeypot: people never see the "website" field, bots fill it. Pretend success, store nothing.
    if (body.website) return reply({ ok: true });

    var row, subject;
    if (body.form === "enquiry") {
      var name = text(body.name, 100, true, "Name");
      var email = emailOf(body.email);
      var product = text(body.productInterest, 80);
      row = [
        new Date(), name, email, text(body.organisation, 160), text(body.role, 100),
        text(body.phone, 30), product || "General enquiry", text(body.message, 2000), text(body.source, 80), "New",
      ];
      subject = "New website enquiry: " + name;
    } else if (body.form === "career") {
      var first = text(body.first, 50, true, "First name");
      var last = text(body.last, 49);
      var cEmail = emailOf(body.email);
      var phone = text(body.phone, 30, true, "Phone");
      var about = text(body.description, 1500);
      var link = saveResume(body.resume, first + " " + last);
      row = [new Date(), first, last, cEmail, phone, about, link, "New"];
      subject = "New career application: " + first + " " + last;
    } else {
      throw new UserError("Unknown form.");
    }

    // The lock stops two submissions from landing on the same row at the same moment.
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheetFor(SHEETS[body.form]).appendRow(row.map(safeCell));
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail(NOTIFY_EMAIL, subject, describe(SHEETS[body.form].headers, row) +
          "\n\nSheet: " + SpreadsheetApp.getActive().getUrl());
      } catch (mailErr) {
        console.error(mailErr); // the row is saved; a failed alert must not fail the submission
      }
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: err instanceof UserError ? err.message : "Could not save. Please try again." });
  }
}

/** Opening the /exec URL in a browser shows this; handy to confirm the deployment is live. */
function doGet() {
  return reply({ ok: true, service: "apricity-forms" });
}

function UserError(message) {
  this.message = message;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Trimmed string capped at max; throws a readable error when a required field is empty. */
function text(value, max, required, label) {
  var s = value == null ? "" : String(value).trim();
  if (required && !s) throw new UserError(label + " is required.");
  if (s.length > max) throw new UserError((label || "A field") + " is too long.");
  return s;
}

function emailOf(value) {
  var s = text(value, 200, true, "Email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw new UserError("Enter a valid email address.");
  return s;
}

/** A leading quote stops the sheet from running cells that start with = + - @ as formulas. */
function safeCell(v) {
  return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
}

function sheetFor(def) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(def.name);
  if (!sh) {
    sh = ss.insertSheet(def.name);
    sh.appendRow(def.headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, def.headers.length).setFontWeight("bold");
  }
  return sh;
}

/** Saves the resume to a private Drive folder and returns its link. */
function saveResume(file, who) {
  if (!file || !file.data || !file.name) throw new UserError("Resume is required.");
  var ext = String(file.name).split(".").pop().toLowerCase();
  if (FILE_TYPES.indexOf(ext) === -1) throw new UserError("Resume must be PDF, Word, JPG or PNG.");
  var bytes = Utilities.base64Decode(file.data);
  if (bytes.length > MAX_FILE_BYTES) throw new UserError("File is too large (max 5 MB).");

  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HHmm");
  var safeName = (stamp + " " + who).replace(/[^\w .-]/g, "").trim() + "." + ext;
  var blob = Utilities.newBlob(bytes, file.type || "application/octet-stream", safeName);
  return resumeFolder().createFile(blob).getUrl(); // inherits the folder's sharing: private to the owner
}

function resumeFolder() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("RESUME_FOLDER_ID");
  if (id) {
    try {
      return DriveApp.getFolderById(id);
    } catch (e) {
      // folder was deleted: make a new one below
    }
  }
  var folder = DriveApp.createFolder(RESUME_FOLDER);
  props.setProperty("RESUME_FOLDER_ID", folder.getId());
  return folder;
}

function describe(headers, row) {
  return headers.map(function (h, i) { return h + ": " + row[i]; }).join("\n");
}

/** Run once from the editor (select setup, click Run) to create both tabs and grant permissions. */
function setup() {
  sheetFor(SHEETS.enquiry);
  sheetFor(SHEETS.career);
  resumeFolder();
}
