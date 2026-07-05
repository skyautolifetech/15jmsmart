// Hand-drawn SVG diagrams for the motorised-door / UniFi Access docs.
// Pure SVG (server-rendered, scalable, no asset prefixing needed).
import { asset } from "@/app/lib/basePath";

const C = {
  power: "#dc2626",
  open: "#2563eb",
  lock: "#d97706",
  safety: "#0d9488",
  comms: "#7c3aed",
  status: "#059669",
  reserved: "#94a3b8",
  ink: "#0f1e33",
  muted: "#5a6b82",
  line: "#94a3b8",
};

// ---- System integration: UniFi reader → Access Hub → W42 → door ----
export function SystemDiagram() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1000 560" role="img" aria-label="UniFi Access to W42 opener wiring diagram" style={{ width: "100%", height: "auto" }}>
        <defs>
          <marker id="arr" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
            <path d="M0,0 L7,3 L0,6 Z" fill={C.muted} />
          </marker>
          <marker id="arrB" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
            <path d="M0,0 L7,3 L0,6 Z" fill={C.open} />
          </marker>
          <marker id="arrG" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
            <path d="M0,0 L7,3 L0,6 Z" fill={C.status} />
          </marker>
        </defs>

        {/* PSU */}
        <rect x="60" y="28" width="180" height="52" rx="10" fill="#fff7ed" stroke="#fed7aa" />
        <text x="150" y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>24 V DC supply</text>
        <text x="150" y="69" textAnchor="middle" fontSize="11" fill={C.muted}>protected / UPS circuit</text>

        {/* Reader */}
        <rect x="40" y="220" width="190" height="96" rx="12" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="135" y="252" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>UniFi reader</text>
        <text x="135" y="274" textAnchor="middle" fontSize="11.5" fill={C.muted}>NFC card · phone tap</text>
        <text x="135" y="291" textAnchor="middle" fontSize="11.5" fill={C.muted}>PIN · wave-to-unlock</text>

        {/* Hub */}
        <rect x="310" y="190" width="210" height="180" rx="12" fill="#eef2ff" stroke="#c7d2fe" />
        <text x="415" y="217" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={C.ink}>UniFi Access Hub</text>
        <line x1="328" y1="228" x2="502" y2="228" stroke="#c7d2fe" />
        <text x="328" y="252" fontSize="12" fill={C.muted}>• validates credential</text>
        <text x="328" y="275" fontSize="12" fill={C.open} fontWeight="700">• lock relay (dry)</text>
        <text x="328" y="298" fontSize="12" fill={C.status}>• DPS input</text>
        <text x="328" y="321" fontSize="12" fill={C.muted}>• REX input</text>
        <text x="328" y="344" fontSize="12" fill={C.muted}>• managed in UniFi app</text>

        {/* W42 */}
        <rect x="600" y="180" width="220" height="210" rx="12" fill="#f5f3ff" stroke="#ddd6fe" />
        <text x="710" y="207" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={C.ink}>W42 door opener</text>
        <line x1="618" y1="218" x2="802" y2="218" stroke="#ddd6fe" />
        <text x="618" y="243" fontSize="12.5" fill={C.power} fontWeight="700">⑥⑦  24 V in</text>
        <text x="618" y="268" fontSize="12.5" fill={C.open} fontWeight="700">③   open input</text>
        <text x="618" y="293" fontSize="12.5" fill={C.lock} fontWeight="700">②   lock sense</text>
        <text x="618" y="318" fontSize="12.5" fill={C.status} fontWeight="700">①   closed output</text>
        <text x="618" y="343" fontSize="12.5" fill={C.safety} fontWeight="700">⑨   anti-pinch</text>
        <text x="618" y="368" fontSize="11" fill={C.muted}>④ serial (config/control)</text>

        {/* Door */}
        <rect x="880" y="220" width="96" height="150" rx="10" fill="#ecfdf5" stroke="#bbf7d0" />
        <text x="928" y="290" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>Door</text>
        <text x="928" y="309" textAnchor="middle" fontSize="11" fill={C.muted}>leaf +</text>
        <text x="928" y="324" textAnchor="middle" fontSize="11" fill={C.muted}>push arm</text>

        {/* small inputs */}
        <rect x="600" y="430" width="104" height="42" rx="8" fill="#fff" stroke={C.line} />
        <text x="652" y="456" textAnchor="middle" fontSize="11.5" fill={C.ink}>REX button</text>
        <rect x="716" y="430" width="120" height="42" rx="8" fill="#fff" stroke={C.line} />
        <text x="776" y="450" textAnchor="middle" fontSize="11" fill={C.ink}>Anti-pinch</text>
        <text x="776" y="464" textAnchor="middle" fontSize="11" fill={C.ink}>IR beam / edge</text>
        <rect x="846" y="430" width="128" height="42" rx="8" fill="#fff" stroke="#fed7aa" strokeDasharray="4 3" />
        <text x="910" y="450" textAnchor="middle" fontSize="11" fill={C.ink}>Electric lock</text>
        <text x="910" y="464" textAnchor="middle" fontSize="11" fill={C.muted}>(optional)</text>

        {/* wires */}
        {/* reader -> hub */}
        <line x1="230" y1="266" x2="306" y2="266" stroke={C.muted} strokeWidth="2" markerEnd="url(#arr)" />
        <text x="268" y="258" textAnchor="middle" fontSize="10.5" fill={C.muted}>credential</text>
        {/* psu -> hub */}
        <path d="M150,80 L150,210 L306,210" fill="none" stroke={C.power} strokeWidth="2" markerEnd="url(#arr)" />
        {/* psu -> w42 24V (top route) */}
        <path d="M240,54 L700,54 L700,160 L700,232 L614,239" fill="none" stroke={C.power} strokeWidth="2" markerEnd="url(#arr)" />
        <text x="470" y="46" textAnchor="middle" fontSize="10.5" fill={C.power}>24 V DC</text>
        {/* hub relay -> w42 open */}
        <line x1="520" y1="266" x2="596" y2="264" stroke={C.open} strokeWidth="2.5" markerEnd="url(#arrB)" />
        <text x="558" y="256" textAnchor="middle" fontSize="10.5" fill={C.open} fontWeight="700">open pulse</text>
        {/* w42 closed -> hub DPS (return) */}
        <path d="M598,314 C560,330 545,318 522,300" fill="none" stroke={C.status} strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#arrG)" />
        <text x="556" y="332" textAnchor="middle" fontSize="10" fill={C.status}>door state</text>
        {/* w42 -> door */}
        <line x1="822" y1="290" x2="876" y2="290" stroke={C.muted} strokeWidth="2" markerEnd="url(#arr)" />
        <text x="849" y="282" textAnchor="middle" fontSize="9.5" fill={C.muted}>drive</text>
        {/* rex -> w42 (③ sig2) */}
        <line x1="652" y1="430" x2="652" y2="394" stroke={C.muted} strokeWidth="2" markerEnd="url(#arr)" />
        {/* sensor -> w42 ⑨ */}
        <line x1="776" y1="430" x2="776" y2="394" stroke={C.safety} strokeWidth="2" markerEnd="url(#arr)" />
        {/* lock -> w42 ② */}
        <path d="M910,430 L910,300 L824,292" fill="none" stroke={C.lock} strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arr)" />
        <text x="940" y="360" textAnchor="middle" fontSize="10" fill={C.lock}>lock sense</text>
      </svg>
      <p className="diagram-cap">
        On a valid credential, the UniFi Access Hub&apos;s dry-contact lock relay pulses the W42&apos;s
        <b> open input (③)</b>; 24 V powers both; the W42&apos;s <b>closed output (①)</b> can report
        door state back to the Hub&apos;s DPS. The electric lock (for secure doors) and the anti-pinch
        sensor are optional add-ons.
      </p>
    </div>
  );
}

// ---- Interface photo with English callouts overlaid on the original image ----
type CO = { n: string; t: string; mx: number; my: number; tx: number; ty: number; a: "start" | "middle" | "end" };
const CALLOUTS: CO[] = [
  { n: "⑥", t: "24 V +", mx: 522, my: 87, tx: 812, ty: 68, a: "start" },
  { n: "⑦", t: "24 V −", mx: 497, my: 116, tx: 812, ty: 98, a: "start" },
  { n: "⑧", t: "Reserved", mx: 527, my: 134, tx: 812, ty: 128, a: "start" },
  { n: "⑨", t: "Anti-pinch (safety)", mx: 522, my: 159, tx: 812, ty: 158, a: "start" },
  { n: "⑩", t: "Reserved", mx: 527, my: 186, tx: 812, ty: 188, a: "start" },
  { n: "⑪", t: "Common ground", mx: 525, my: 211, tx: 812, ty: 218, a: "start" },
  { n: "⑬", t: "Motor / output lead", mx: 742, my: 157, tx: 812, ty: 256, a: "start" },
  { n: "⑫", t: "24 V power lead", mx: 722, my: 79, tx: 690, ty: 16, a: "middle" },
  { n: "⑤", t: "Reserved", mx: 329, my: 169, tx: 198, ty: 150, a: "end" },
  { n: "④", t: "Serial · 9600 baud", mx: 325, my: 204, tx: 198, ty: 196, a: "end" },
  { n: "③", t: "Dry-contact OPEN", mx: 367, my: 242, tx: 210, ty: 352, a: "middle" },
  { n: "②", t: "Lock / access sense", mx: 397, my: 242, tx: 470, ty: 352, a: "middle" },
  { n: "①", t: "Door-closed output", mx: 427, my: 242, tx: 700, ty: 352, a: "middle" },
];

export function InterfacePhotoEN() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1020 372" role="img" aria-label="W42 controller interface photo with English labels" style={{ width: "100%", height: "auto" }}>
        <image href={asset("/doors/iface-photo.png")} x="215" y="40" width="570" height="270" preserveAspectRatio="xMidYMid meet" />
        <rect x="215" y="40" width="570" height="270" fill="none" stroke="#cbd5e1" />
        {CALLOUTS.map((c) => {
          // where the leader meets the text
          const ex = c.a === "start" ? c.tx - 5 : c.a === "end" ? c.tx + 5 : c.tx;
          const ey = c.a === "middle" ? (c.ty < 40 ? c.ty + 6 : c.ty - 11) : c.ty - 4;
          const txtX = c.a === "start" ? c.tx + 19 : c.a === "end" ? c.tx - 19 : c.tx;
          return (
            <g key={c.n} fontSize="13" fontFamily="Segoe UI, system-ui, sans-serif">
              <line x1={c.mx} y1={c.my} x2={ex} y2={ey} stroke="#94a3b8" strokeWidth="1.2" />
              <circle cx={c.mx} cy={c.my} r="3.4" fill="#2563eb" stroke="#fff" strokeWidth="1" />
              <text x={c.a === "start" ? c.tx : c.a === "end" ? c.tx : c.tx} y={c.ty} textAnchor={c.a} fontWeight="800" fill="#1d4ed8">{c.n}</text>
              <text x={txtX} y={c.ty} textAnchor={c.a === "middle" ? "middle" : c.a} dy={c.a === "middle" ? 16 : 0} fill="#334155">{c.t}</text>
            </g>
          );
        })}
      </svg>
      <p className="diagram-cap">
        English callouts overlaid on the manufacturer&apos;s interface photo. Functions per the spec:
        <b> ⑥⑦</b> 24 V power, <b>③</b> dry-contact open trigger, <b>②</b> lock/access sense,
        <b> ①</b> door-closed output, <b>④</b> serial, <b>⑨</b> anti-pinch, <b>⑤⑧⑩</b> reserved,
        <b> ⑪</b> common ground. <b>⑫⑬</b> are factory-wired plugs (24 V lead / motor lead), not
        itemised in the original text.
      </p>
    </div>
  );
}

// ---- MBR door — plan view & swing (double door, from the sketch) ----
export function MbrDoorSwing() {
  const HX = 400;          // wall centreline
  const TOP = 120;         // top jamb (leaf A hinge)
  const BOT = 340;         // bottom jamb (leaf B hinge)
  const MID = (TOP + BOT) / 2; // leaves meet here
  const L = (BOT - TOP) / 2;   // each leaf width
  return (
    <div className="diagram">
      <svg viewBox="0 0 620 470" role="img" aria-label="MBR double door plan view and swing direction" style={{ width: "100%", height: "auto" }}>
        <defs>
          <marker id="sw" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#2563eb" />
          </marker>
        </defs>

        {/* room labels */}
        <text x="150" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f1e33">MBR foyer</text>
        <text x="150" y="170" textAnchor="middle" fontSize="11.5" fill="#5a6b82">(chandelier vestibule)</text>
        <text x="528" y="372" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f1e33">Hallway /</text>
        <text x="528" y="392" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f1e33">lift lobby</text>

        {/* wall (vertical) with the double-door opening as a gap */}
        <rect x={HX - 7} y="36" width="14" height={TOP - 36} fill="#0f1e33" />
        <rect x={HX - 7} y={BOT} width="14" height={430 - BOT} fill="#0f1e33" />
        <line x1={HX - 7} y1={TOP} x2={HX + 7} y2={TOP} stroke="#0f1e33" strokeWidth="2" />
        <line x1={HX - 7} y1={BOT} x2={HX + 7} y2={BOT} stroke="#0f1e33" strokeWidth="2" />

        {/* swing arcs (both leaves sweep into the foyer, meeting at MID) */}
        <path d={`M ${HX - L} ${TOP} A ${L} ${L} 0 0 1 ${HX} ${MID}`} fill="none" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="6 4" />
        <path d={`M ${HX - L} ${BOT} A ${L} ${L} 0 0 0 ${HX} ${MID}`} fill="none" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="6 4" />
        <path d={`M ${HX - 40} ${MID - 30} L ${HX - 8} ${MID - 6}`} fill="none" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#sw)" />
        <path d={`M ${HX - 40} ${MID + 30} L ${HX - 8} ${MID + 6}`} fill="none" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#sw)" />

        {/* the two leaves, shown open (90°) */}
        <line x1={HX} y1={TOP} x2={HX - L} y2={TOP} stroke="#1d4ed8" strokeWidth="7" strokeLinecap="round" />
        <line x1={HX} y1={BOT} x2={HX - L} y2={BOT} stroke="#1d4ed8" strokeWidth="7" strokeLinecap="round" />

        {/* hinges (one per jamb) */}
        <circle cx={HX} cy={TOP} r="5" fill="#fff" stroke="#0f1e33" strokeWidth="2.5" />
        <circle cx={HX} cy={BOT} r="5" fill="#fff" stroke="#0f1e33" strokeWidth="2.5" />
        <text x={HX + 14} y={TOP - 4} fontSize="12" fontWeight="700" fill="#0f1e33">hinge</text>
        <text x={HX + 14} y={BOT + 16} fontSize="12" fontWeight="700" fill="#0f1e33">hinge</text>

        {/* labels */}
        <text x={HX - L} y={TOP - 14} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">leaf 1</text>
        <text x={HX - L} y={BOT + 26} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d4ed8">leaf 2</text>
        <text x={HX - L - 8} y={MID + 4} textAnchor="end" fontSize="12" fill="#2563eb">swing</text>
        <text x={HX + 14} y={MID + 4} fontSize="11.5" fill="#5a6b82">leaves meet</text>
      </svg>
      <p className="diagram-cap">
        Plan symbol for the <b>MBR door — a double door</b> (two leaves). Both leaves are{" "}
        <b>hinged on their jambs and swing into the foyer</b>, meeting at the centre, matching the
        direction in your sketch. The W42 opener(s) and any UniFi access mount on this swing.{" "}
        <b>Active/inactive leaf, leaf widths and the clear opening</b> still need confirming against
        the ID floor plan.
      </p>
    </div>
  );
}

// ---- W42 terminal / interface map (English translation of the connector) ----
const PADS = [
  { n: "①", tag: "CLOSED", c: C.status },
  { n: "②", tag: "LOCK", c: C.lock },
  { n: "③", tag: "OPEN", c: C.open },
  { n: "④", tag: "SERIAL", c: C.comms },
  { n: "⑤", tag: "—", c: C.reserved },
  { n: "⑥", tag: "24V+", c: C.power },
  { n: "⑦", tag: "24V−", c: C.power },
  { n: "⑧", tag: "—", c: C.reserved },
  { n: "⑨", tag: "SAFETY", c: C.safety },
  { n: "⑩", tag: "—", c: C.reserved },
];

export function TerminalMap() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1000 210" role="img" aria-label="W42 controller terminal map" style={{ width: "100%", height: "auto" }}>
        {/* board */}
        <rect x="40" y="78" width="920" height="74" rx="10" fill="#f1f5f9" stroke="#cbd5e1" />
        {PADS.map((p, i) => {
          const cx = 95 + i * 90;
          return (
            <g key={i}>
              <circle cx={cx} cy={56} r={15} fill={p.c} />
              <text x={cx} y={61} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{p.n}</text>
              <rect x={cx - 30} y={94} width={60} height={42} rx={6} fill="#fff" stroke={p.c} />
              <text x={cx} y={119} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={p.c}>{p.tag}</text>
              <line x1={cx} y1={71} x2={cx} y2={78} stroke={p.c} strokeWidth="2" />
            </g>
          );
        })}
        {/* legend */}
        {[
          { c: C.power, t: "Power" }, { c: C.open, t: "Open trigger" }, { c: C.lock, t: "Lock sense" },
          { c: C.status, t: "Status" }, { c: C.safety, t: "Safety" }, { c: C.comms, t: "Serial" },
          { c: C.reserved, t: "Reserved" },
        ].map((l, i) => {
          const x = 60 + i * 135;
          return (
            <g key={i}>
              <rect x={x} y={182} width={13} height={13} rx={3} fill={l.c} />
              <text x={x + 19} y={193} fontSize="11.5" fill={C.muted}>{l.t}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
