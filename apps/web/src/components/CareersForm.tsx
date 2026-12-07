"use client";
import { toast } from "./Toaster";
import { useState } from "react";
import { PUBLIC_API_URL } from "@/lib/api";

/** Posts multipart to POST /careers; the API stores the resume and lists the application under Admin > Leads. */
export function CareersForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = new FormData(e.currentTarget);
    const file = body.get("resume") as File;
    if (file.size > 5 * 1024 * 1024) { setError("File is too large (max 5 MB)."); setState("error"); return; }
    try {
      const res = await fetch(`${PUBLIC_API_URL}/api/v1/careers`, { method: "POST", body });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(res.status === 429 ? "Too many requests. Please try again in a minute." : j.error ?? "Could not send. Please check the fields and try again.");
      }
      setState("done");
      toast("Application received. Thank you.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send.");
      setState("error");
    }
  }

  if (state === "done") return <p role="status" className="rounded-stock border border-rule-2 bg-paper-200 p-6 font-medium">Thank you. We have received your application.</p>;

  const field = "field";
  const label = "mb-2 block text-sm font-medium";
  return (
    <form onSubmit={onSubmit} className="relative grid gap-6 text-left text-ink sm:grid-cols-2">
      <div><label className={label} htmlFor="c-first">First name *</label><input className={field} id="c-first" name="first" required maxLength={50} autoComplete="given-name" /></div>
      <div><label className={label} htmlFor="c-last">Last name</label><input className={field} id="c-last" name="last" maxLength={49} autoComplete="family-name" /></div>
      <div><label className={label} htmlFor="c-email">Email *</label><input className={field} id="c-email" name="email" type="email" required autoComplete="email" /></div>
      <div><label className={label} htmlFor="c-phone">Phone *</label><input className={field} id="c-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" /></div>
      <div className="sm:col-span-2"><label className={label} htmlFor="c-desc">Description</label><textarea className={field} id="c-desc" name="description" rows={4} maxLength={1500} /></div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="c-resume">Upload resume *</label>
        <input className={`${field} file:mr-3 file:rounded-input file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-paper`} id="c-resume" name="resume" type="file" required accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
        <p className="mt-2 text-sm text-muted">PDF, Word (doc, docx), JPG or PNG. Maximum 5 MB.</p>
      </div>
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <button className="btn btn-primary" disabled={state === "sending"} type="submit">{state === "sending" ? "Sending…" : "Submit"}</button>
        {state === "error" && <p role="alert" className="mt-3 text-sm font-medium text-error">{error}</p>}
      </div>
    </form>
  );
}
