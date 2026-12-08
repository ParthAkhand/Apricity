"use client";
import { useState } from "react";
import { submit } from "@/lib/public-api";

type Opt = { slug: string; name: string };

/** Demo / contact request -> "Enquiries" tab of the Google Sheet. `website` is the honeypot. */
export function LeadForm({ products, source, defaultProduct = "" }: { products: Opt[]; source: string; defaultProduct?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      await submit("enquiry", { ...body, source });
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-card border border-hairline bg-surface-2 p-6 text-lg">
        Request sent. We have your details and will get back to you.
      </p>
    );
  }

  const id = (n: string) => `${source}-${n}`;
  return (
    <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
      <div><label className="label" htmlFor={id("name")}>Name *</label><input className="field" id={id("name")} name="name" required maxLength={100} autoComplete="name" /></div>
      <div><label className="label" htmlFor={id("email")}>Email *</label><input className="field" id={id("email")} name="email" type="email" required maxLength={200} autoComplete="email" /></div>
      <div><label className="label" htmlFor={id("org")}>Organisation</label><input className="field" id={id("org")} name="organisation" maxLength={160} autoComplete="organization" /></div>
      <div><label className="label" htmlFor={id("role")}>Role</label><input className="field" id={id("role")} name="role" maxLength={100} autoComplete="organization-title" /></div>
      <div><label className="label" htmlFor={id("phone")}>Phone</label><input className="field" id={id("phone")} name="phone" type="tel" maxLength={30} autoComplete="tel" /></div>
      <div>
        <label className="label" htmlFor={id("interest")}>Interested in</label>
        <select className="field" id={id("interest")} name="productInterest" defaultValue={defaultProduct}>
          <option value="">General enquiry</option>
          {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2"><label className="label" htmlFor={id("msg")}>Message</label><textarea className="field" id={id("msg")} name="message" rows={4} maxLength={2000} /></div>
      {/* Honeypot: hidden from people and assistive tech; bots fill it and the script discards the lead. */}
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="pill-primary disabled:opacity-60" disabled={state === "sending"} type="submit">
          {state === "sending" ? "Sending…" : "Request a demo"}
        </button>
        <span className="text-sm text-ink-muted">Fields marked * are required.</span>
        {state === "error" ? <p role="alert" className="w-full text-danger">{error}</p> : null}
      </div>
    </form>
  );
}
