import { MapPin, ScanFace, CalendarCheck, Users } from "lucide-react";

/** Code-built Matrix Track sample on a cotton sheet: the face frame and the three things a mark records. */
export function FaceScanHero() {
  return (
    <figure className="stock p-6 sm:p-8" role="img" aria-label="Illustration of face attendance with location and leave records">
      <figcaption className="mb-5 flex justify-between border-b border-ink/80 pb-3"><span className="text-lg font-semibold">Face attendance</span><span className="text-sm text-ink/70">Sample</span></figcaption>
      <div className="grid place-items-center rounded-input bg-paper-200 py-10">
        <div className="relative grid h-40 w-40 place-items-center">
          <ScanFace size={84} strokeWidth={1.25} className="text-ink" aria-hidden />
          <span className="scan-line absolute left-2 right-2 top-3 h-0.5 bg-accent" style={{ ["--d" as string]: "100px" }} />
          {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((c) => (
            <span key={c} className={`absolute h-6 w-6 border-ink ${c}`} />
          ))}
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-3 border-t border-rule pt-4 text-sm">
        {[[MapPin, "Geotagged"], [Users, "1:N group mode"], [CalendarCheck, "Leave management"]].map(([I, l], k) => {
          const Icon = I as typeof MapPin;
          return <li key={l as string} className={`flex flex-col gap-2 ${k > 0 ? "border-l border-rule pl-4" : ""}`}><Icon size={18} aria-hidden />{l as string}</li>;
        })}
      </ul>
    </figure>
  );
}
