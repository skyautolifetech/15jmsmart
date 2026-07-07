import { Fragment } from "react";
import DocChrome from "@/app/components/DocChrome";
import { asset } from "@/app/lib/basePath";
import "./costing.css";

export const metadata = {
  title: "Electrical Works — Preliminary Costing — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * Line items transcribed from the contractor quotation (02 Jul 2026),
 *   with the contractor's identity withheld, plus the 4-sheet SLD.
 *   All figures in SGD; GST at 9%. Totals are computed from the lines
 *   so the page can never drift from its own arithmetic.
 * ------------------------------------------------------------------ */

const GST = 0.09;

type Line = { desc: string; note?: string; qty: string; unit: number; total: number };
type Quote = { key: string; title: string; date: string; blurb: string; lines: Line[] };

const fmt = (n: number) =>
  "$" + n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const quotes: Quote[] = [
  {
    key: "works",
    title: "Quotation — Electrical installation works",
    date: "02 Jul 2026",
    blurb:
      "The main installation package: all lighting and power points, isolators, the custom 150 A main switchboard and three sub-boards per the SLD, hacking/concealment and statutory submission.",
    lines: [
      { desc: "Lighting points", note: "2×1.5mm² PVC + 1.5mm² CPC in concealed GI conduit / surface PVC casing", qty: "236 nos", unit: 65, total: 15340 },
      { desc: "Install light fittings, LED strip & looping wiring", note: "technician, tools & materials; fittings supplied by client", qty: "1 lot", unit: 13800, total: 13800 },
      { desc: "13 A single switch socket outlet", note: "2×2.5mm² PVC + CPC in GI conduit", qty: "50 nos", unit: 110, total: 5500 },
      { desc: "13 A twin switch socket outlet", note: "2×2.5mm² PVC + CPC in GI conduit", qty: "90 nos", unit: 130, total: 11700 },
      { desc: "13 A twin underfloor socket outlet box", note: "golf simulator room", qty: "1 no", unit: 380, total: 380 },
      { desc: "15 A switch socket outlet", note: "laundry", qty: "3 nos", unit: 180, total: 540 },
      { desc: "20 A DP isolator", qty: "1 no", unit: 320, total: 320 },
      { desc: "20 A DP isolator incl. 20 A DP switch", qty: "1 no", unit: 380, total: 380 },
      { desc: "32 A TPN isolator (400 V)", note: "infinity pool pump; 4×6mm² PVC + CPC", qty: "1 no", unit: 850, total: 850 },
      { desc: "Data point — Cat 6 in conduit / trunking", qty: "5 nos", unit: 200, total: 1000 },
      { desc: "Custom 400 V 150 A MSB per SLD", qty: "1 lot", unit: 10500, total: 10500 },
      { desc: "400 V 40 A sub-board DB-B per SLD", qty: "1 lot", unit: 2800, total: 2800 },
      { desc: "400 V 40 A sub-board DB-2 per SLD", qty: "1 lot", unit: 2500, total: 2500 },
      { desc: "400 V 40 A sub-board DB-3 per SLD", qty: "1 lot", unit: 2300, total: 2300 },
      { desc: "Hacking & concealment of all wiring to suit new layout", note: "incl. cement back; excludes making good final finishes", qty: "1 lot", unit: 6000, total: 6000 },
      { desc: "Earth bonding for metal frame & equipotential bonding", qty: "1 lot", unit: 750, total: 750 },
      { desc: "SLD & as-built drawings — preparation and submission", note: "client, landlord & authorities", qty: "1 lot", unit: 1000, total: 1000 },
    ],
  },
];

const quoteSubtotal = (q: Quote) => q.lines.reduce((s, l) => s + l.total, 0);
const combinedExGst = quotes.reduce((s, q) => s + quoteSubtotal(q), 0);
const combinedGst = combinedExGst * GST;
const combinedIncGst = combinedExGst + combinedGst;
const upper = combinedIncGst * 1.5;

function PrelimBanner({ repeat = false }: { repeat?: boolean }) {
  return (
    <div className="prelim">
      <span className="ic">⚠️</span>
      <div>
        <h3>{repeat ? "Preliminary costing — repeated for emphasis" : "Preliminary costing — read this first"}</h3>
        <p>
          These figures are <b>preliminary, priced off the M&amp;E drawings provided</b> — not a final
          contract sum. <b>The actual amount could be up to ~50% higher</b>: the current plan lacks
          many power sockets, has almost no LAN (data) cabling, no audio cable runs, and the
          electrical DBs will need to be enlarged to take the additional circuits. Budget on that
          basis and re-quote once the final point layout, structured-cabling and audio scopes are
          issued.
        </p>
      </div>
    </div>
  );
}

export default function ElectricalCostingPage() {
  return (
    <DocChrome slug="electrical-costing">
      <div className="doc-costing">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">⚡ Electrical · Preliminary Costing</span>
            <h1>
              Electrical Works — <span className="cost-accent">Preliminary Costing</span>
            </h1>
            <p className="sub">
              The contractor quotation for the electrical works at 15 Jalan Merlimau, transcribed
              line by line with the contractor&apos;s identity withheld — together with the four-sheet
              SLD shop drawing.
            </p>
            <div className="meta">
              <span>📍 Novena, Singapore</span>
              <span>🏷️ Quotation dated 02 Jul 2026</span>
              <span>💲 SGD · GST 9%</span>
              <span>🕵️ Contractor identity withheld</span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            <PrelimBanner />

            {quotes.map((q) => {
              const sub = quoteSubtotal(q);
              const gst = sub * GST;
              return (
                <Fragment key={q.key}>
                  <div className="sec-head">
                    <h2>{q.title}</h2>
                    <span className="ln" />
                    <span className="ct">{q.date}</span>
                  </div>
                  <p className="lead">{q.blurb}</p>
                  <div className="tbl-wrap">
                    <table className="cost">
                      <thead>
                        <tr>
                          <th>Description of works</th>
                          <th className="num">Qty</th>
                          <th className="num">Unit price</th>
                          <th className="num">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {q.lines.map((l, i) => (
                          <tr key={i}>
                            <td>
                              {l.desc}
                              {l.note && <span className="sub">{l.note}</span>}
                            </td>
                            <td className="num">{l.qty}</td>
                            <td className="num">{fmt(l.unit)}</td>
                            <td className="num">{fmt(l.total)}</td>
                          </tr>
                        ))}
                        <tr className="sub-row">
                          <td colSpan={3}>Sub-total (ex-GST)</td>
                          <td className="num">{fmt(sub)}</td>
                        </tr>
                        <tr className="sub-row">
                          <td colSpan={3}>GST @ 9%</td>
                          <td className="num">{fmt(gst)}</td>
                        </tr>
                        <tr className="tot-row">
                          <td colSpan={3}>Total (inc-GST)</td>
                          <td className="num">{fmt(sub + gst)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Fragment>
              );
            })}

            {/* combined */}
            <div className="sec-head">
              <h2>Costing summary</h2>
              <span className="ln" />
              <span className="ct">quoted works + planning envelope</span>
            </div>
            <div className="tbl-wrap">
              <table className="cost">
                <thead>
                  <tr>
                    <th>Quotation</th>
                    <th className="num">Ex-GST</th>
                    <th className="num">Inc-GST</th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.map((q) => {
                    const sub = quoteSubtotal(q);
                    return (
                      <tr key={q.key}>
                        <td>{q.title}</td>
                        <td className="num">{fmt(sub)}</td>
                        <td className="num">{fmt(sub * (1 + GST))}</td>
                      </tr>
                    );
                  })}
                  <tr className="tot-row">
                    <td>Total quoted works</td>
                    <td className="num">{fmt(combinedExGst)}</td>
                    <td className="num">{fmt(combinedIncGst)}</td>
                  </tr>
                  <tr className="grand-row">
                    <td>Realistic planning envelope (quoted + ~50% for known gaps)</td>
                    <td className="num">—</td>
                    <td className="num">up to ~{fmt(upper)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* why higher */}
            <div className="sec-head">
              <h2>Why the final number will be higher</h2>
              <span className="ln" />
              <span className="ct">known gaps</span>
            </div>
            <div className="gaps">
              <div className="gap"><h4>🔌 Not enough power sockets</h4><p>The drawn socket count is low for a house of this size and use. Expect a substantially higher final count once furniture, appliance and AV layouts are fixed.</p></div>
              <div className="gap"><h4>🌐 Almost no LAN cabling</h4><p>Only <b>5 data points</b> are quoted — against a smart home that needs dozens of drops (12 WiFi APs, 16 cameras, door access, intercom, LPR, AV). The structured-cabling scope is essentially still to be added.</p></div>
              <div className="gap"><h4>🔊 No audio cabling</h4><p>No speaker / audio cable runs appear anywhere in the quote. Multi-room audio, home theatre and outdoor speakers all need first-fix cabling before ceilings close.</p></div>
              <div className="gap"><h4>⚡ DBs must be enlarged</h4><p>The quoted boards are sized to the drawn circuits. The review&apos;s remediation (per-circuit RCBOs, split RCD groups, SPDs) plus the added sockets/LAN/audio circuits mean every board needs more ways than quoted.</p></div>
            </div>

            <div className="box info">
              ℹ️&nbsp;
              <span>
                <b>Quotation terms (both quotes):</b> items are subject to final site quantity count —
                deviations become variation orders. Excludes anything not itemised and
                removal/reinstatement of existing finishes. Payment 30% on confirmation / 70% on
                completion. Insurance limited to the contractor&apos;s general public-liability and
                work-injury cover.
              </span>
            </div>

            {/* SLD sheets */}
            <div className="sec-head">
              <h2>SLD shop drawing — all four sheets</h2>
              <span className="ln" />
              <span className="ct">02 Jul 2026</span>
            </div>
            <p className="lead">
              The latest shop-drawing Single Line Diagram, sheet by sheet. Click any sheet to open it
              full-size; the original PDF is linked below.
            </p>
            <div className="sld-grid">
              {[
                { n: 1, cap: "Sheet 1 — MSB (150 A main switchboard)" },
                { n: 2, cap: "Sheet 2 — DB-B (basement)" },
                { n: 3, cap: "Sheet 3 — DB-2 (second storey)" },
                { n: 4, cap: "Sheet 4 — DB-3 (attic)" },
              ].map((sh) => (
                <figure key={sh.n}>
                  <a href={asset(`/electrical/sld/sld-${sh.n}.png`)} target="_blank" rel="noopener noreferrer">
                    <img src={asset(`/electrical/sld/sld-${sh.n}.png`)} alt={sh.cap} loading="lazy" />
                  </a>
                  <figcaption>{sh.cap}</figcaption>
                </figure>
              ))}
            </div>

            {/* Next steps */}
            <div className="sec-head">
              <h2>Next steps</h2>
              <span className="ln" />
              <span className="ct">and known blockers</span>
            </div>
            <div className="gaps">
              <div className="gap" style={{ borderLeftColor: "#059669" }}>
                <h4>▶ New electrical plan</h4>
                <p><b>The electrical team + SKY are to create a new electrical plan</b> — incorporating the missing sockets, LAN and audio cabling, the enlarged DBs and the remediation items from the review — before the works are re-quoted.</p>
              </div>
              <div className="gap">
                <h4>🚧 Blocker — ceiling rework for cove lighting</h4>
                <p>The ceilings in several cove-lighting areas will need to be <b>reworked</b> before the electrical plan can be finalised, including: <b>Level 1 living</b>, <b>Level 1 dining</b>, <b>B1 entertainment</b>, the <b>gym</b> and the <b>study</b>.</p>
              </div>
            </div>

            {/* Sample planning — marked-up SLD Rev B */}
            <div className="sec-head">
              <h2>Sample planning — marked-up SLD (Rev B)</h2>
              <span className="ln" />
              <span className="ct">evidence of the replanning</span>
            </div>
            <p className="lead">
              The new electrical plan is already in motion. These four sheets are the Rev B SLD marked
              up with the planned changes — RCD groups split (40 A DP RCCB ×3 per group), MCB types
              corrected, additional MCB ways added per floor, and surge arrestors introduced at the
              boards — exactly the direction the review's remediation list calls for. Click any sheet
              to open it full-size.
            </p>
            <div className="sld-grid">
              {[
                { n: 1, cap: "Planning sheet 1 — MSB markups (RCCB splits, added ways, surge protection)" },
                { n: 2, cap: "Planning sheet 2 — DB-B markups (RCCB splits ×3, surge arrestor, added MCBs)" },
                { n: 3, cap: "Planning sheet 3 — DB-2 markups (RCCB splits ×3, surge arrestor, added MCBs)" },
                { n: 4, cap: "Planning sheet 4 — DB-3 markups (RCCB splits ×3, lighting surge arrestor, added MCBs)" },
              ].map((sh) => (
                <figure key={`plan-${sh.n}`}>
                  <a href={asset(`/electrical/sld-planning/plan-${sh.n}.png`)} target="_blank" rel="noopener noreferrer">
                    <img src={asset(`/electrical/sld-planning/plan-${sh.n}.png`)} alt={sh.cap} loading="lazy" />
                  </a>
                  <figcaption>{sh.cap}</figcaption>
                </figure>
              ))}
            </div>

            <div className="pdf-row">
              <a href={asset("/electrical/sld-revb-planning.pdf")} target="_blank" rel="noopener noreferrer">
                📝 Marked-up SLD Rev B — planning PDF
              </a>
              <a href={asset("/electrical/sld-shop-drawing-2026-07-02.pdf")} target="_blank" rel="noopener noreferrer">
                📐 SLD shop drawing PDF — MSB · DB-B · DB-2 · DB-3 (02 Jul 2026)
              </a>
            </div>

            <PrelimBanner repeat />
          </div>
        </main>
      </div>
    </DocChrome>
  );
}
