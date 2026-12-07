import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Logos are the ones used on the previous site. Only Insstanto has a known public URL.
const partners = [
  { name: "Human Matrix Securite", logo: "/partners/human-matrix-securite.png", href: "" },
  { name: "Insstanto", logo: "/partners/insstanto.png", href: "https://insstanto.com/" },
  { name: "Solaris", logo: "/partners/solaris.png", href: "" },
];

/** A plain logo row on a hairline: the logo, the name under it. */
export function Partners() {
  return (
    <section className="border-t border-rule py-[var(--section-gap-s)]" aria-labelledby="partners-h">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <h2 id="partners-h" className="text-title lg:col-span-3">Our industry partners</h2>
        <ul className="grid grid-cols-3 gap-8 lg:col-span-8 lg:col-start-5">
          {partners.map((p) => {
            const img = <Image src={p.logo} alt={`${p.name} logo`} width={200} height={200} className="h-24 w-24 object-contain sm:h-32 sm:w-32" />;
            const name = <span className="mt-4 text-sm font-medium sm:text-base">{p.name}</span>;
            return (
              <li key={p.name} className="flex flex-col items-start">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-start rounded-stock">
                    {img}
                    <span className="inline-flex items-center gap-1 underline decoration-rule-2 underline-offset-4 transition-colors duration-200 group-hover:decoration-accent-d">{name}<ArrowUpRight size={16} aria-hidden className="mt-4" /><span className="sr-only">(opens in a new tab)</span></span>
                  </a>
                ) : (
                  <>{img}{name}</>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
