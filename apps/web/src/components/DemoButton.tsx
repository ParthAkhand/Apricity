"use client";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { LeadForm } from "./LeadForm";

export function DemoButton({ products, className = "btn btn-primary", label = "Request a demo", defaultProduct }: { products: { slug: string; name: string }[]; className?: string; label?: string; defaultProduct?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  // Mount the form only after first open: keeps hydration light on every page.
  const [opened, setOpened] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => { setOpened(true); ref.current?.showModal(); }}>{label}</button>
      <dialog ref={ref} aria-labelledby="demo-title" className="stock w-[min(40rem,92vw)] p-0">
        <div className="relative p-6 sm:p-10">
          <button type="button" aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-stock transition-colors duration-200 hover:bg-paper-200" onClick={() => ref.current?.close()}><X size={20} aria-hidden /></button>
          <h2 id="demo-title" className="mb-2 text-title">Request a demo</h2>
          <p className="mb-8 text-ink/75">Tell us a little about your organisation and we will get in touch.</p>
          {opened && <LeadForm products={products} source="demo-modal" defaultProduct={defaultProduct} />}
        </div>
      </dialog>
    </>
  );
}
