import { DemoButton } from "./DemoButton";

/** The page's one ink band: the demo request again, as the close. */
export function CloseBand({ title, line, products }: { title: string; line: string; products: { slug: string; name: string }[] }) {
  return (
    <section className="board on-dark py-[var(--section-gap-s)]">
      <div className="container-x grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h2 className="text-board-type">{title}</h2>
          <p className="mt-6 max-w-[48ch] text-lead text-board-muted">{line}</p>
        </div>
        <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end"><DemoButton products={products} /></div>
      </div>
    </section>
  );
}
