import type { ReactNode } from "react";

/** Inner-page hero (Banner posture): the desk under the nav, the title large, the page's first section by 640px.
 * `eyebrow` is kept in the props for callers but no longer printed: the title names the page. */
export function PageHero({ title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="desk -mt-[76px] flex min-h-[58svh] items-end border-b border-rule pb-20 pt-[172px]">
      <div className="container-x grid w-full gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h1 className="settle text-display lg:col-span-8">{title}</h1>
        {(lead || children) && (
          <div className="settle lg:col-span-4 lg:pb-3" style={{ ["--d" as string]: "120ms" }}>
            {lead && <p className="max-w-[44ch] text-lead text-ink/80">{lead}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

/** Kept for callers: an icon set inline, no tile. */
export function IconTile({ children }: { children: ReactNode }) {
  return <span className="inline-grid shrink-0 text-ink [&>svg]:h-6 [&>svg]:w-6">{children}</span>;
}
