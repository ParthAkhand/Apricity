import { Fragment } from "react";
import { HeroMesh } from "./HeroMesh";

/** Inner-page hero: same word rise as the home hero (CSS, server-rendered for LCP) over the drifting mesh. */
export function PageHero({ title, lead, children, aside }: { title: string; lead?: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  const words = title.split(" ");
  return (
    <section className="relative isolate -mt-16 overflow-hidden pb-16 pt-36 lg:pb-24 lg:pt-44">
      <HeroMesh />
      <div className={`container-site ${aside ? "grid items-center gap-12 lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-6" : undefined}>
          <h1 className="display-lg max-w-[18ch]">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span data-motion className="rise" style={{ animationDelay: `${i * 50}ms` }}>{w}</span>{" "}
              </Fragment>
            ))}
          </h1>
          {lead || children ? (
            <div data-motion className="rise mt-6" style={{ animationDelay: `${words.length * 50 + 120}ms` }}>
              {lead ? <p className="subhead max-w-[46ch]">{lead}</p> : null}
              {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
            </div>
          ) : null}
        </div>
        {aside ? <div data-motion className="rise lg:col-span-6" style={{ animationDelay: "250ms" }}>{aside}</div> : null}
      </div>
    </section>
  );
}
