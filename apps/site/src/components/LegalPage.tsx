import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/api";

export async function legalMetadata(slug: string): Promise<Metadata> {
  const p = await getPage(slug);
  return { title: p?.title ?? "Legal", alternates: { canonical: `/${slug}` } };
}

/** Legal text exactly as stored (carried over unchanged from the previous site). */
export async function LegalPage({ slug }: { slug: string }) {
  const p = await getPage(slug);
  if (!p) notFound();
  return (
    <div className="container-site max-w-[52rem] pb-24 pt-16 lg:pt-24">
      <h1 className="display-lg">{p.title}</h1>
      <div className="mt-12 space-y-5 text-lg leading-relaxed text-ink-muted">
        {/* The stored text starts with its own title; the h1 already shows it. */}
        {p.body
          .split("\n\n")
          .filter((para, i) => !(i === 0 && para.trim() === p.title))
          .map((para, i) => (
            <p key={i} className="whitespace-pre-line">{para}</p>
          ))}
      </div>
    </div>
  );
}
