// Forms post straight to the Google Apps Script web app (apps-script/Code.gs), which writes to the Google Sheet.
export const SHEETS_URL = process.env.NEXT_PUBLIC_SHEETS_URL ?? "";

/** Sends one form to the sheet and turns failures into a sentence a person can act on. */
export async function submit(form: "enquiry" | "career", fields: Record<string, unknown>) {
  if (!SHEETS_URL) throw new Error("The form is not connected yet. Please email or call us instead.");
  // text/plain keeps this a "simple" request: Apps Script cannot answer a CORS preflight.
  const res = await fetch(SHEETS_URL, {
    method: "POST",
    headers: { "content-type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ form, ...fields }),
  }).catch(() => null);
  const j = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!j?.ok) throw new Error(j?.error ?? "Could not send. Check your connection and try again.");
}
