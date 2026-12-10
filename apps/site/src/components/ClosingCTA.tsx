import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Settings } from "@apricity/shared";
import { telHref } from "@/lib/api";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

/** Closing spotlight card: request a demo + contact facts. `href` lets a landing page point at its own form. */
export function ClosingCTA({ settings: s, title = "See it on your own data", href = "/contact#lead-form" }: { settings: Settings; title?: string; href?: string }) {
  return (
    <section aria-labelledby="cta-h" className="container-site pb-24 lg:pb-32">
      <Reveal className="relative overflow-hidden rounded-spot border border-hairline bg-surface-1 p-8 sm:p-12 lg:p-16">
        {/* Coral + violet light at 60% max under pure-white text (6.45:1 and up). */}
        <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 90% at 100% 100%, rgb(255 85 119 / 0.6), transparent 70%), radial-gradient(50% 70% at 0% 0%, rgb(106 76 245 / 0.45), transparent 70%)" }} />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="cta-h" className="display-lg max-w-[12ch]">{title}</h2>
            <p className="subhead mt-5 max-w-[34ch]">Tell us about your organisation and we will set up a demo.</p>
            <div className="mt-8">
              <Magnetic>
                <Link href={href} className="pill-primary">Request a demo <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </Magnetic>
            </div>
          </div>
          <address className="text-lg not-italic lg:col-span-5">
            <p>{s.address}</p>
            <p className="mt-3 flex flex-col gap-1">
              <a href={telHref(s.phone)} className="num w-fit underline-offset-4 hover:underline">{s.phone}</a>
              <a href={`mailto:${s.email}`} className="w-fit underline-offset-4 hover:underline">{s.email}</a>
            </p>
          </address>
        </div>
      </Reveal>
    </section>
  );
}
