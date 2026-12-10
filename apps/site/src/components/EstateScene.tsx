import type { CSSProperties } from "react";
import { Building2, Factory, GraduationCap, Hospital, Hotel, House, Landmark, School, ShoppingBag, type LucideIcon } from "lucide-react";

// Ported from the 2D scene on matrixestate.in: a bus drives past the kinds of estate the product manages.
// Generic building types only, never a named institution (CLAUDE.md rules).
type Bld = { title: string; sub: string; icon: LucideIcon; w: number; h: number; color: string; roof: string };
const BUILDINGS: Bld[] = [
  { title: "Campus", sub: "Covered end to end", icon: GraduationCap, w: 170, h: 62, color: "#b07a4f", roof: "pediment" },
  { title: "School", sub: "Attendance live", icon: School, w: 100, h: 65, color: "#3b4cca", roof: "flag" },
  { title: "Corporate office", sub: "Inspections on", icon: Building2, w: 65, h: 100, color: "#2f3d73", roof: "antenna" },
  { title: "Hospital", sub: "Facilities tracked", icon: Hospital, w: 90, h: 80, color: "#4338ca", roof: "cross" },
  { title: "Housing society", sub: "Access controlled", icon: House, w: 85, h: 70, color: "#5a3d8f", roof: "gable" },
  { title: "Industrial plant", sub: "Contracts managed", icon: Factory, w: 100, h: 75, color: "#4a4f66", roof: "chimney" },
  { title: "Commercial mall", sub: "Daily inspection", icon: ShoppingBag, w: 120, h: 60, color: "#1d6f7a", roof: "sign" },
  { title: "Govt. complex", sub: "Roles in place", icon: Landmark, w: 75, h: 90, color: "#1e3a8a", roof: "dome" },
  { title: "Hotel", sub: "Guest services active", icon: Hotel, w: 80, h: 70, color: "#6a3d8f", roof: "hotel" },
];

// Background skyline blocks: [x, top, width] in a 1310-wide tile, drawn twice so the loop is seamless.
const SKY = [[0, 80, 45], [55, 40, 60], [125, 100, 35], [170, 20, 75], [255, 70, 50], [315, 50, 90], [415, 90, 45], [470, 30, 80], [560, 60, 65], [635, 110, 40], [685, 45, 70], [765, 85, 55], [830, 25, 85], [925, 65, 60], [995, 100, 45], [1050, 35, 70], [1130, 75, 70], [1210, 55, 90]];

function Skyline({ flip }: { flip?: boolean }) {
  return (
    <svg width="2620" height="180" viewBox="0 0 2620 180" fill="currentColor" className="shrink-0" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      {[0, 1310].map((o) => SKY.map(([x, y, w]) => <rect key={`${o}-${x}`} x={x + o} y={y} width={w} height={180 - y} rx="2" />))}
    </svg>
  );
}

function Bus() {
  return (
    <div className="es-bus">
      <div className="es-bus__shadow" />
      <svg viewBox="0 0 240 100" className="es-bus__body h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="es-bus-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd25e" /><stop offset="55%" stopColor="#f5b301" /><stop offset="100%" stopColor="#d48f00" />
          </linearGradient>
          <linearGradient id="es-bus-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e2a5e" /><stop offset="100%" stopColor="#0b1130" />
          </linearGradient>
          <linearGradient id="es-bus-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff1bf" stopOpacity="0.4" /><stop offset="100%" stopColor="#fff1bf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="226,62 400,36 400,98 226,72" fill="url(#es-bus-beam)" />
        <rect x="44" y="3" width="96" height="9" rx="3" fill="#c98500" />
        <rect x="50" y="5" width="84" height="2" rx="1" fill="#ffd25e" opacity="0.6" />
        <path d="M14 10 H198 Q214 10 220 24 L228 48 Q230 54 230 60 V74 Q230 80 224 80 H14 Q6 80 6 72 V18 Q6 10 14 10 Z" fill="url(#es-bus-body)" />
        <path d="M14 12 H198 Q210 12 215 20 H10 Q10 12 14 12 Z" fill="#ffffff" opacity="0.22" />
        <g fill="url(#es-bus-glass)">
          {[16, 52, 88, 124].map((x) => <rect key={x} x={x} y="20" width="30" height="24" rx="4" />)}
        </g>
        <g fill="#ffffff" opacity="0.14">
          {[20, 56, 92, 128].map((x) => <path key={x} d={`M${x} 42 L${x + 14} 22 H${x + 20} L${x + 6} 42 Z`} />)}
        </g>
        <rect x="162" y="20" width="24" height="56" rx="3" fill="url(#es-bus-glass)" />
        <line x1="174" y1="22" x2="174" y2="74" stroke="#f5b301" strokeWidth="1.5" opacity="0.7" />
        <path d="M192 20 H204 Q212 20 215 28 L222 46 H192 Z" fill="url(#es-bus-glass)" />
        <path d="M198 22 L206 22 L200 44 L194 44 Z" fill="#ffffff" opacity="0.12" />
        <rect x="6" y="50" width="156" height="4" fill="#10183a" opacity="0.85" />
        <rect x="186" y="50" width="42" height="4" fill="#10183a" opacity="0.85" />
        <text x="106" y="70" textAnchor="middle" fontWeight="800" fontSize="12.5" letterSpacing="1.6" fill="#10183a">APRICITY</text>
        <path d="M154 60 l-4 7 h4 l-2 6 l6 -8 h-4 l2 -5 z" fill="#10183a" />
        <rect x="222" y="60" width="8" height="8" rx="2.5" fill="#fff6cc" />
        <rect x="6" y="58" width="4" height="10" rx="1.5" fill="#ff5a5a" />
        {[50, 190].map((x) => (
          <g key={x}>
            <circle cx={x} cy="80" r="17" fill="#10183a" />
            <circle cx={x} cy="80" r="14" fill="#0b0e1f" stroke="#2c3150" strokeWidth="2" />
            <g className="es-bus__wheel">
              <circle cx={x} cy="80" r="7.5" fill="#aab3d6" />
              <path d={`M${x} 73.5 V86.5 M${x - 6.5} 80 H${x + 6.5} M${x - 4.6} 75.4 L${x + 4.6} 84.6 M${x + 4.6} 75.4 L${x - 4.6} 84.6`} stroke="#4b5378" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx={x} cy="80" r="2.2" fill="#10183a" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Animated estate drive-by: CSS-only, so it renders without JS and freezes under reduced motion. */
export function EstateScene() {
  return (
    <figure className="tile overflow-hidden" aria-label="Illustration: a bus drives past the kinds of estate Matrix Estate Management covers">
      <div className="es-scene" aria-hidden>
        <div className="es-sun" />
        <div className="es-haze" />
        <div className="es-layer es-layer--far"><Skyline /><Skyline /></div>
        <div className="es-layer es-layer--mid"><Skyline flip /><Skyline flip /></div>
        <div className="es-layer es-layer--near">
          {[...BUILDINGS, ...BUILDINGS].map((b, i) => {
            const Icon = b.icon;
            const style = { "--w": `${b.w}px`, "--h": `${b.h}px`, "--c": b.color, "--d": `${(i % 9) * 0.45}s`, "--off": `${(i * 14) % 42}px` } as CSSProperties;
            return (
              <div key={i} className="es-bld" style={style}>
                <div className="es-bld__label">
                  <span className="es-bld__icon"><Icon className="h-3.5 w-3.5" strokeWidth={2.25} /></span>
                  <span>
                    <span className="es-bld__title">{b.title}</span>
                    <span className="es-bld__sub"><i />{b.sub}</span>
                  </span>
                </div>
                <div className="es-bld__body">
                  <span className={`es-roof es-roof--${b.roof}`}>{b.roof === "hotel" ? "HOTEL" : null}</span>
                  <span className="es-bld__win" />
                  <span className="es-bld__lit" />
                </div>
              </div>
            );
          })}
        </div>
        <div className="es-lamps" />
        <div className="es-road"><div className="es-road__lane" /><div className="es-road__edge" /></div>
        <Bus />
      </div>
      <figcaption className="border-t border-hairline px-4 py-3 text-sm text-ink-muted">Illustrative</figcaption>
    </figure>
  );
}
