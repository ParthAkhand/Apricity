"use client";
import { useState } from "react";
import { submit } from "@/lib/public-api";

const MAX = 5 * 1024 * 1024; // same limit as apps-script/Code.gs

/** File -> base64 (without the data: prefix), the form Apps Script can receive. */
const toBase64 = (f: File) =>
  new Promise<string>((ok, fail) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(",")[1] ?? "");
    r.onerror = () => fail(new Error("Could not read the file."));
    r.readAsDataURL(f);
  });

/** Career application -> "Career Applications" tab of the Google Sheet; the resume goes to Drive. */
export function CareersForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    const file = body.get("resume") as File;
    if (file.size > MAX) {
      setError("File is too large (max 5 MB).");
      setState("error");
      return;
    }
    setState("sending");
    try {
      const fields = Object.fromEntries([...body.entries()].filter(([k]) => k !== "resume"));
      await submit("career", { ...fields, resume: { name: file.name, type: file.type, data: await toBase64(file) } });
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send.");
      setState("error");
    }
  }

  if (state === "done") {
    return <p role="status" className="rounded-card border border-hairline bg-surface-2 p-6 text-lg">Application sent. Thank you.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
      <div><label className="label" htmlFor="c-first">First name *</label><input className="field" id="c-first" name="first" required maxLength={50} autoComplete="given-name" /></div>
      <div><label className="label" htmlFor="c-last">Last name</label><input className="field" id="c-last" name="last" maxLength={49} autoComplete="family-name" /></div>
      <div><label className="label" htmlFor="c-email">Email *</label><input className="field" id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" /></div>
      <div><label className="label" htmlFor="c-phone">Phone *</label><input className="field" id="c-phone" name="phone" type="tel" required minLength={5} maxLength={30} autoComplete="tel" /></div>
      <div className="sm:col-span-2"><label className="label" htmlFor="c-desc">About you</label><textarea className="field" id="c-desc" name="description" rows={4} maxLength={1500} /></div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="c-resume">Resume *</label>
        <input
          className="field file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-black"
          id="c-resume" name="resume" type="file" required accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" aria-describedby="c-resume-hint"
        />
        <p id="c-resume-hint" className="mt-1.5 text-sm text-ink-muted">PDF, Word (doc, docx), JPG or PNG. Maximum 5 MB.</p>
      </div>
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="pill-primary disabled:opacity-60" disabled={state === "sending"} type="submit">{state === "sending" ? "Sending…" : "Send application"}</button>
        {state === "error" ? <p role="alert" className="w-full text-danger">{error}</p> : null}
      </div>
    </form>
  );
}
