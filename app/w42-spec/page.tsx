import Link from "next/link";
import DocChrome from "@/app/components/DocChrome";
import SpecImages from "@/app/motorised-doors/SpecImages";
import { TerminalMap, InterfacePhotoEN } from "@/app/motorised-doors/diagrams";
import { asset } from "@/app/lib/basePath";
import "../gallery/gallery.css";
import "../motorised-doors/doors.css";
import "./spec.css";

export const metadata = {
  title: "HDKJK007 / W42 — Spec Sheet (English) — 15 Jalan Merlimau",
};

const overview: [string, React.ReactNode][] = [
  ["Manufacturer", "Beijing Hongdian Technology Co., Ltd."],
  ["Document", "HDKJK007 — Door open/close system specification"],
  ["Product model", <b key="m">HDKJK007</b>],
  ["Product name", <>W42 door opener <span style={{ color: "var(--muted)" }}>(door operator / 开关门机)</span></>],
  ["Working voltage", <b key="v">DC 24 V</b>],
  ["Motor power", "62 W"],
  ["Output torque", <b key="t">≤ 350 kgf·cm</b>],
  ["Dimensions", "160 mm (L) × 46 mm (W) × 85 mm (H)"],
  ["Housing material", "Aluminium-alloy gearbox housing"],
  ["Colour", "Lead-grey (aluminium) + black"],
  ["Working temperature", "−20 °C to 45 °C"],
];

const electrical: [string, React.ReactNode][] = [
  ["Working voltage", "DC 24 V"],
  ["Current", <>Standby <b>28 mA</b> · no-load running <b>100–300 mA</b> · max <b>2200 mA (2.2 A)</b></>],
  ["Open/close cycles", "100,000+ (standard door, 24-hour automatic cycling)"],
  ["Communication", "Bluetooth"],
  ["Configuration", "WeChat mini-program (over Bluetooth)"],
];

const terminals = [
  { n: "①", c: "#059669", title: "Door-closed status output", text: "When used as a single door, the opener outputs a low-level signal once the door is fully closed. Left pin = signal, right pin = ground." },
  { n: "②", c: "#d97706", title: "Lock / access-control sense", text: "Connect across the two terminals of a smart-lock motor (detecting motor rotation as the “open” signal), or across an access-control maglock (determining opening from whether the maglock is energised). Maximum withstand voltage 30 V; polarity-independent." },
  { n: "③", c: "#2563eb", title: "Dry-contact OPEN trigger (×2)", text: "Low-level triggered, with a built-in 3.3 V pull-up. Left pin = ground; right pins = signal 2 then signal 1. Shorting signal 1 to ground triggers an open command; signal 2 behaves identically." },
  { n: "④", c: "#7c3aed", title: "Serial communication", text: "Serial-protocol port used for control, configuration and similar operations. Baud rate 9600." },
  { n: "⑤⑧⑩", c: "#94a3b8", title: "Reserved", text: "Reserved interfaces — currently unused." },
  { n: "⑥⑦", c: "#dc2626", title: "24 V DC power input", text: "24 V supply. Observe polarity; the input has reverse-connection protection (the two wires short if connected in reverse)." },
  { n: "⑨", c: "#0d9488", title: "Anti-pinch safety input", text: "Low-level triggered, with a built-in 3.3 V pull-up. Shorting this pin to ground triggers the anti-pinch (obstruction) signal." },
];

const dimImgs = [{ src: "/doors/spec-p4.png", w: 1191, h: 1684, caption: "Opener, push-rod & slide-rail dimensions" }];
const mountImgs = [
  { src: "/doors/spec-p5.png", w: 1191, h: 1684, caption: "Installation cut-out drawing" },
  { src: "/doors/spec-p6.png", w: 1191, h: 1684, caption: "Hole layout & installation diagram" },
];
const wireImgs = [{ src: "/doors/spec-p7.png", w: 1191, h: 1684, caption: "Pre-embedded wiring diagram" }];
const ifaceImg = [{ src: "/doors/spec-p3.png", w: 1191, h: 1684, caption: "Original interface diagram (Chinese)" }];
const enPages = [1, 2, 3, 4, 5, 6, 7].map((i) => ({
  src: `/doors/spec-en-p${i}.png`, w: 1191, h: 1684, caption: `English translation — page ${i}`,
}));

function KV({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <div className="kv">
      {rows.map(([k, v]) => (
        <div className="row" key={k}>
          <div className="k">{k}</div>
          <div className="v">{v}</div>
        </div>
      ))}
    </div>
  );
}

export default function W42SpecPage() {
  return (
    <DocChrome slug="w42-spec">
      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">📘 Datasheet · English translation</span>
          <h1>
            HDKJK007 / W42 <span className="doors-accent">Door Opener</span> — Spec Sheet
          </h1>
          <p className="sub">
            A full English translation of the manufacturer&apos;s specification for the W42 door
            opener (Beijing Hongdian Technology). Diagrams are re-drawn in English where useful; the
            original sheet pages are included and linked at the end.
          </p>
          <div className="meta">
            <span>🔩 W42 open/close door machine</span>
            <span>⚡ DC 24 V · 62 W · ≤350 kgf·cm</span>
            <span>📡 Bluetooth config</span>
          </div>
        </div>
      </header>

      <main>
        <div className="wrap">
          <div className="box info" style={{ marginTop: 22 }}>
            📘&nbsp;
            <span>
              A <b>full English-overlay translation</b> of the original 7-page PDF is available —
              every page with the Chinese text, diagram titles, labels and wiring legend translated
              in place.{" "}
              <a href={asset("/doors/HDKJK007-W42-spec-EN.pdf")} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, color: "#1d4ed8" }}>
                Download the English PDF →
              </a>
            </span>
          </div>

          {/* Overview */}
          <div className="sec-head"><h2>Product overview</h2><span className="ln" /><span className="ct">1 / 7</span></div>
          <KV rows={overview} />

          {/* Control method */}
          <div className="sec-head"><h2>Control method</h2><span className="ln" /><span className="ct">interfaces</span></div>
          <ul className="bullets">
            <li>2× dry-contact interfaces</li>
            <li>1× universal door-lock &amp; access-control interface</li>
            <li>1× serial communication interface</li>
          </ul>
          <div className="box info" style={{ marginTop: 14 }}>
            ℹ️&nbsp;
            <span>
              <b>Compatible locks:</b> smart locks, electronic locks, access-control systems, building
              intercoms, card readers and other door-control devices available on the market.
            </span>
          </div>

          {/* Electrical */}
          <div className="sec-head"><h2>Electrical characteristics</h2><span className="ln" /><span className="ct">DC 24 V</span></div>
          <KV rows={electrical} />

          {/* Terminal map */}
          <div className="sec-head"><h2>Terminal / interface map</h2><span className="ln" /><span className="ct">connector ①–⑬</span></div>
          <p className="lead">The manufacturer&apos;s interface photo, with English labels overlaid on each terminal:</p>
          <InterfacePhotoEN />
          <p className="lead" style={{ marginTop: 18 }}>And the same connector as a simplified English schematic — each pin&apos;s full description follows.</p>
          <TerminalMap />
          <div className="terms">
            {terminals.map((t) => (
              <div className="term" key={t.n}>
                <div className="badge" style={{ background: t.c }}>{t.n}</div>
                <div className="body">
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <SpecImages items={ifaceImg} />
            <p className="note-orig">Original interface page from the manufacturer PDF, for reference.</p>
          </div>

          {/* Dimensions */}
          <div className="sec-head"><h2>Dimensions</h2><span className="ln" /><span className="ct">opener · push rod · rail</span></div>
          <p className="lead">
            Opener body 160 × 46 × 85 mm (mounting plate 192 mm). Both a push-rod arm (for swing
            leaves) and a slide rail (for sliding leaves) are available.
          </p>
          <SpecImages items={dimImgs} />

          {/* Mounting */}
          <div className="sec-head"><h2>Mounting &amp; cut-out</h2><span className="ln" /><span className="ct">installation</span></div>
          <SpecImages items={mountImgs} />

          {/* Wiring */}
          <div className="sec-head"><h2>Pre-embedded wiring</h2><span className="ln" /><span className="ct">first-fix</span></div>
          <p className="lead">Recommended conduit / cable runs to pre-embed before the opener is fitted.</p>
          <SpecImages items={wireImgs} />

          {/* English-overlay PDF — all pages */}
          <div className="sec-head"><h2>English-overlay PDF — all pages</h2><span className="ln" /><span className="ct">7 pages</span></div>
          <p className="lead">Every page of the original spec sheet, translated in place. Click to enlarge, or download the PDF.</p>
          <SpecImages items={enPages} />

          {/* footer links */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
            <a className="pdf-link" href={asset("/doors/HDKJK007-W42-spec-EN.pdf")} target="_blank" rel="noopener noreferrer">
              📘 English PDF (overlay translation)
            </a>
            <a className="pdf-link" href={asset("/doors/HDKJK007-W42-spec.pdf")} target="_blank" rel="noopener noreferrer">
              📄 Original PDF (Chinese)
            </a>
            <Link className="pdf-link" href="/motorised-doors">← Motorised door &amp; UniFi Access analysis</Link>
          </div>
          <p className="note-orig">
            Translation provided for working reference; in case of any discrepancy the manufacturer&apos;s
            original specification prevails.
          </p>
        </div>
      </main>
    </DocChrome>
  );
}
