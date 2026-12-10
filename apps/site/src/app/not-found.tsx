import Link from "next/link";
import { HeroMesh } from "@/components/HeroMesh";
import { Magnetic } from "@/components/Magnetic";

export default function NotFound() {
  return (
    <section className="relative isolate -mt-16 flex min-h-[80vh] items-center overflow-hidden pb-24 pt-40">
      <HeroMesh />
      <div className="container-site">
        <p className="num display-xxl text-ink-muted" aria-hidden>404</p>
        <h1 className="display-lg mt-4 max-w-[16ch]">This page is not here</h1>
        <p className="subhead mt-5 max-w-[44ch]">The link may be old or mistyped. Start from the home page or see what we build.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnetic><Link href="/" className="pill-primary">Go to the home page</Link></Magnetic>
          <Magnetic><Link href="/products" className="pill-secondary">See products</Link></Magnetic>
        </div>
      </div>
    </section>
  );
}
