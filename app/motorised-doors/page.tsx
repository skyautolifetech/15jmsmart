import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import DocChrome from "@/app/components/DocChrome";
import SpecImages from "./SpecImages";
import { SystemDiagram, MbrDoorSwing } from "./diagrams";
import { asset } from "@/app/lib/basePath";
import "../gallery/gallery.css";
import "./doors.css";

export const metadata = {
  title: "Motorised Doors & Gates — UniFi Access Plan — 15 Jalan Merlimau",
};

type Row = { opening: string; type: string; access: string; accessClass: string; owner: React.ReactNode; status: string };
type Group = { group: string; rows: Row[] };

const plan: Group[] = [
  {
    group: "Motorised sliding doors — no UniFi Access",
    rows: [
      { opening: "L1 wet kitchen", type: "Sliding door", access: "No", accessClass: "none", owner: "Motorised opener only (W42 slide-rail)", status: "planned" },
      { opening: "L3 MBR toilet", type: "Sliding door", access: "No", accessClass: "none", owner: "Motorised opener only (W42 slide-rail)", status: "planned" },
    ],
  },
  {
    group: "Add-on motor + UniFi Access",
    rows: [
      { opening: "MBR door (master bedroom)", type: "Cast-aluminium double door (梵客松)", access: "TBC", accessClass: "tbc", owner: <>W42 opener · access via <b>Accessco</b> (TBC)</>, status: "vendor" },
      { opening: "Other doors getting a retrofit motor + access", type: "Existing leaves", access: "Yes", accessClass: "yes", owner: <><b>Accessco</b> — site inspect &amp; plan</>, status: "vendor" },
    ],
  },
  {
    group: "L2 bedroom doors (4×)",
    rows: [
      { opening: "Level 2 bedroom doors (×4)", type: "8DOORS Velto Arte (alu swing)", access: "TBC", accessClass: "tbc", owner: <><b>8DOORS</b> — to plan</>, status: "vendor" },
    ],
  },
  {
    group: "Gates — UniFi Access",
    rows: [
      { opening: "Front gate + front side gate", type: "Gate", access: "Yes", accessClass: "yes", owner: <><b>Gate company</b> — site inspect</>, status: "vendor" },
      { opening: "Back gate", type: "Gate", access: "Yes", accessClass: "yes", owner: <><b>UniFi installer</b> — to propose</>, status: "vendor" },
    ],
  },
];

const statusLabel: Record<string, string> = { confirmed: "Confirmed", planned: "Planned", tbc: "TBC", vendor: "With vendor", none: "—" };
const accessLabel: Record<string, string> = { yes: "Yes", no: "None", tbc: "TBC", none: "None" };

const specImgs = [
  { src: "/doors/spec-p3.png", w: 1191, h: 1684, caption: "Controller interface map (①–⑩)" },
  { src: "/doors/spec-p4.png", w: 1191, h: 1684, caption: "Dimensions — opener, push arm & rail" },
  { src: "/doors/spec-p6.png", w: 1191, h: 1684, caption: "Mounting / cut-out diagram" },
  { src: "/doors/spec-p7.png", w: 1191, h: 1684, caption: "Pre-embedded wiring layout" },
];

export default function MotorisedDoorsPage() {
  return (
    <DocChrome slug="motorised-doors">
      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">🚪 Access · Motorised doors</span>
          <h1>
            Motorised Doors &amp; Gates — <span className="doors-accent">UniFi Access</span> Plan
          </h1>
          <p className="sub">
            Scope and ownership for every motorised opening at 15 Jalan Merlimau — sliding doors,
            add-on door motors, the 8DOORS bedroom leaves, and the gates. Some run UniFi Access for
            credentialed entry; each workstream has an owner lined up to inspect, plan or propose.
          </p>
          <div className="meta">
            <span>📍 Novena, Singapore</span>
            <span>🔩 Door opener ref: HDKJK007 (W42), DC24V</span>
            <span>🔑 Access: Ubiquiti UniFi Access</span>
            <span>🤝 Vendors: Accessco · 8DOORS · gate co. · UniFi installer</span>
          </div>
        </div>
      </header>

      <main>
        <div className="wrap">
          {/* ---- Scope & ownership ---- */}
          <div className="sec-head">
            <h2>Scope &amp; ownership</h2>
            <span className="ln" />
            <span className="ct">who plans what</span>
          </div>
          <p className="lead">
            The motorised openings, grouped by approach. Sliding doors are motorised but kept off
            UniFi Access; the gates and the add-on door motors run UniFi Access for credentialed
            entry. Each line has the party lined up to inspect, plan or propose.
          </p>
          <div className="tbl-wrap">
            <table className="doors">
              <thead>
                <tr>
                  <th>Opening</th>
                  <th>Type</th>
                  <th>UniFi Access</th>
                  <th>Owner / next step</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {plan.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="grp"><td colSpan={5}>{g.group}</td></tr>
                    {g.rows.map((r, i) => (
                      <tr key={g.group + i}>
                        <td>{r.opening}</td>
                        <td>{r.type}</td>
                        <td><span className={`st st-${r.accessClass === "yes" ? "planned" : r.accessClass === "tbc" ? "tbc" : "none"}`}>{accessLabel[r.accessClass]}</span></td>
                        <td className="owner">{r.owner}</td>
                        <td><span className={`st st-${r.status}`}>{statusLabel[r.status]}</span></td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="box info">
            ℹ️&nbsp;
            <span>
              <b>L2 bedroom doors</b> are the <b>8DOORS Velto Arte</b> (aluminium flush-to-wall swing,
              concealed soft-close hinges).{" "}
              <a href="https://www.8doors.gallery/velto-arte" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, color: "#4338ca" }}>8DOORS</a>{" "}
              will plan the leaves; whether they get add-on motors + UniFi Access is the open question
              for them and Accessco (the motor must expose a dry-contact / relay trigger for UniFi —
              see the wiring map below).
            </span>
          </div>

          {/* ---- Sliding doors (no UniFi) ---- */}
          <div className="sec-head">
            <h2>Sliding doors — standalone electronic (no UniFi)</h2>
            <span className="ln" />
            <span className="ct">L1 kitchen · L3 toilet</span>
          </div>
          <p className="lead">
            The <b>L1 wet kitchen</b> and <b>L3 MBR toilet</b> doors are motorised sliding doors on
            their own — an electronic auto-slider on an overhead track, opened by wave / button /
            occupancy, <b>not</b> tied into UniFi Access. The photo shows the type: overhead track
            operator with a vacant / occupied indicator panel.
          </p>
          <figure className="photo-figure">
            <a href={asset("/doors/sliding-door.webp")} target="_blank" rel="noopener noreferrer">
              <Image src={asset("/doors/sliding-door.webp")} alt="Standalone electronic sliding door on an overhead track with vacant/occupied indicator" width={1200} height={1600} sizes="(max-width: 560px) 80vw, 390px" />
            </a>
            <figcaption>Standalone electronic sliding door — overhead-track operator + vacant / occupied panel. No UniFi Access.</figcaption>
          </figure>

          {/* ---- MBR door swing ---- */}
          <div className="sec-head">
            <h2>MBR door — opening &amp; swing</h2>
            <span className="ln" />
            <span className="ct">double door</span>
          </div>
          <p className="lead">
            The master-bedroom door is a <b>cast-aluminium double door</b> (radial &ldquo;sunburst&rdquo;
            finish, 梵客松) between the chandelier foyer and the hallway / lift lobby. From the
            marked-up floor plan both leaves swing <b>into the foyer</b>; the photo and the
            professional door symbol below capture the door and its swing.
          </p>
          <figure className="photo-figure">
            <a href={asset("/doors/mbr-door.webp")} target="_blank" rel="noopener noreferrer">
              <Image src={asset("/doors/mbr-door.webp")} alt="MBR cast-aluminium double door with radial sunburst finish" width={900} height={1200} sizes="(max-width: 560px) 80vw, 390px" />
            </a>
            <figcaption>MBR door — cast-aluminium <b>double door</b>, radial &ldquo;sunburst&rdquo; finish (梵客松).</figcaption>
          </figure>
          <MbrDoorSwing />
          <div className="box warn">
            ⚠️&nbsp;
            <span>
              <b>To confirm before fabrication:</b> which leaf is the active vs. inactive (dropbolt)
              leaf, the two leaf widths / total clear opening, and that the in-swing into the foyer
              doesn&apos;t foul the chandelier zone. A double door usually needs <b>two W42 openers
              (one per leaf)</b> or a sequenced pair — confirm with the opener supplier / Accessco.
              Send me the ID floor-plan <b>file</b> and I&apos;ll overlay this symbol onto it at scale.
            </span>
          </div>

          {/* ---- The opener ---- */}
          <div className="sec-head">
            <h2>The opener — HDKJK007 / W42</h2>
            <span className="ln" />
            <span className="ct">spec sheet</span>
          </div>
          <p className="lead">
            A DC24V geared door operator (Beijing Hongdian Tech). It works on both swing leaves (push
            arm) and sliding leaves (rail), and — key for this project — exposes a dry-contact
            &ldquo;open&rdquo; trigger and a lock/access-control interface that an external controller
            like UniFi Access can drive.
          </p>
          <div className="spec-cards">
            <div className="spec-card"><div className="l">Supply</div><div className="v">24 V <small>DC</small></div></div>
            <div className="spec-card"><div className="l">Motor power</div><div className="v">62 <small>W</small></div></div>
            <div className="spec-card"><div className="l">Output torque</div><div className="v">≤350 <small>kgf·cm</small></div></div>
            <div className="spec-card"><div className="l">Peak current</div><div className="v">2.2 <small>A / unit</small></div></div>
            <div className="spec-card"><div className="l">Standby current</div><div className="v">28 <small>mA</small></div></div>
            <div className="spec-card"><div className="l">Rated cycles</div><div className="v">100k+</div></div>
            <div className="spec-card"><div className="l">Body</div><div className="v">160×46×85 <small>mm</small></div></div>
            <div className="spec-card"><div className="l">Config</div><div className="v">Bluetooth <small>app</small></div></div>
          </div>
          <div className="tags">
            <span className="tag-pill">2× <b>dry-contact</b> open inputs (③)</span>
            <span className="tag-pill"><b>Lock / access</b> interface, ≤30 V (②)</span>
            <span className="tag-pill"><b>Anti-pinch</b> safety input (⑨)</span>
            <span className="tag-pill"><b>Door-closed</b> status output (①)</span>
            <span className="tag-pill"><b>Serial</b> control, 9600 baud (④)</span>
          </div>

          {/* ---- UniFi Access integration ---- */}
          <div className="sec-head">
            <h2>Connecting UniFi Access</h2>
            <span className="ln" />
            <span className="ct">integration concept</span>
          </div>
          <p className="lead">
            UniFi Access handles <b>who</b> may enter (NFC card, phone tap, Bluetooth wave or PIN) and
            <b> when</b>. The W42 handles the <b>physical motion</b>. They meet at one wire: UniFi
            Access&apos;s door relay pulses the W42&apos;s dry-contact open input.
          </p>
          <SystemDiagram />

          <div className="flow">
            <div className="step"><div className="n">1</div><h4>Credential</h4><p>User taps card / phone or enters PIN at a UniFi Access reader (e.g. UA-G3 / Keypad).</p></div>
            <div className="step"><div className="n">2</div><h4>UniFi decides</h4><p>UniFi Access Hub validates the credential against the schedule and grants access.</p></div>
            <div className="step"><div className="n">3</div><h4>Relay pulses</h4><p>The Hub&apos;s lock relay (dry contact) closes — wired to the W42&apos;s open input (③), shorting signal→GND.</p></div>
            <div className="step"><div className="n">4</div><h4>Door opens</h4><p>The W42 swings/slides the leaf, then auto-closes after its hold time. Anti-pinch (⑨) guards the motion.</p></div>
          </div>

          <h3 style={{ fontSize: 16, margin: "22px 0 10px" }}>Wiring map — UniFi Access ↔ W42</h3>
          <div className="tbl-wrap">
            <table className="doors">
              <thead>
                <tr>
                  <th>W42 terminal</th>
                  <th>Function</th>
                  <th>Connects to</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">⑥ ⑦</td>
                  <td>DC24V power in <span className="sub">reverse-protected; observe polarity</span></td>
                  <td>24 V supply (shared with, or separate from, the UniFi lock supply)</td>
                </tr>
                <tr>
                  <td className="mono">③ sig1 / GND</td>
                  <td>Dry-contact <b>open trigger</b> <span className="sub">low-level, 3.3 V pull-up — short to GND to open</span></td>
                  <td>UniFi Access Hub <b>lock relay</b> (volt-free / dry contact)</td>
                </tr>
                <tr>
                  <td className="mono">② lock</td>
                  <td>Lock-state sense <span className="sub">≤30 V, detects strike/maglock release</span></td>
                  <td>Across the electric lock (optional — lets the opener wait for unlock)</td>
                </tr>
                <tr>
                  <td className="mono">① closed</td>
                  <td>Door-closed status output</td>
                  <td>UniFi Access <b>Door Position Sensor (DPS)</b> input (optional)</td>
                </tr>
                <tr>
                  <td className="mono">⑨ anti-pinch</td>
                  <td>Safety stop <span className="sub">short to GND to halt/reverse</span></td>
                  <td>Safety edge / IR beam (recommended on heavier leaves)</td>
                </tr>
                <tr>
                  <td className="mono">③ sig2</td>
                  <td>Second open input <span className="sub">same as sig1</span></td>
                  <td>Request-to-exit (REX) button or interior reader</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="box req">
            🔓&nbsp;
            <span>
              <b>Fail-safe wiring — power-to-lock, lose-power-to-unlock.</b> Where an indoor door has an
              electric lock, wire it so it is <b>energised to stay locked</b>: a <b>maglock</b> is
              inherently fail-safe (power = locked), or use a <b>fail-safe / fail-open electric
              strike</b> — never a fail-secure strike. Feed the lock from the UniFi Access Hub&apos;s
              relay configured <b>normally-closed (powered when idle)</b> so that an access grant,
              <b> power loss, fire-alarm interface or controller failure all drop power → the lock
              releases</b> and the leaf is free. The W42&apos;s lock-sense input <b>②</b> reads that
              release and the opener then drives the leaf; never let the opener be the only thing
              holding a door shut on a secured opening.
            </span>
          </div>
          <div className="box info">
            ℹ️&nbsp;
            <span>
              <b>Lock vs. open are two jobs.</b> A motor moves the leaf but doesn&apos;t secure it. For
              the <b>gates and any secure door</b>, keep a UniFi-controlled lock / strike <i>and</i>
              trigger the operator: UniFi releases the lock, the motor then opens. For privacy-only
              sliders (L1 wet kitchen, L3 MBR toilet) the opener alone — no UniFi — is enough, which is
              exactly how they&apos;re scoped.
            </span>
          </div>

          {/* ---- Per-door strategy ---- */}
          <div className="sec-head">
            <h2>Locking strategy by door</h2>
            <span className="ln" />
            <span className="ct">security vs. privacy</span>
          </div>
          <div className="box req">
            🔓&nbsp;
            <span>
              <b>Requirement — all indoor motorised doors are FAIL-SAFE, not fail-secure.</b> The lock
              (and, where applicable, the operator) must <b>de-energise to unlock</b>: on power or
              controller loss every indoor door is free to open by hand for egress. Fail-secure
              (stays locked when power is lost) is not permitted on indoor doors.
            </span>
          </div>
          <div className="tbl-wrap">
            <table className="doors">
              <thead>
                <tr><th>Door</th><th>Role</th><th>Recommended setup</th></tr>
              </thead>
              <tbody>
                <tr><td>Front / front-side / back gates</td><td>Security / external</td><td>UniFi Access reader + gate operator + lock/strike + safety beam. Fail-safe for egress / per fire code. Scoped by the gate company / UniFi installer.</td></tr>
                <tr><td>Add-on motor doors</td><td>Internal access</td><td>UniFi reader (or app) + retrofit motor + optional lock — <b>fail-safe</b> (de-energise to unlock). Doors + setup scoped by Accessco on site.</td></tr>
                <tr><td>L2 bedroom doors (4×, 8DOORS)</td><td>Internal / privacy</td><td>8DOORS Velto Arte leaves; motor + UniFi only if adopted, else wave / button. Any lock fitted must be <b>fail-safe</b>. Planned by 8DOORS.</td></tr>
                <tr><td>L1 wet kitchen · L3 MBR toilet (sliders)</td><td>Privacy</td><td>Motorised slide-rail opener only — no UniFi. Occupancy / wave / button; <b>free to slide open by hand on power loss</b>.</td></tr>
              </tbody>
            </table>
          </div>

          {/* ---- Power ---- */}
          <div className="sec-head">
            <h2>Power budget</h2>
            <span className="ln" />
            <span className="ct">24 V DC</span>
          </div>
          <p className="lead">
            The two motorised sliding doors (L1 wet kitchen, L3 MBR toilet) run on W42 openers —
            ~28 mA idle, up to 2.2 A (~53 W) while driving. The add-on door motors (Accessco), the
            8DOORS bedroom motors (if adopted) and the gate operators (gate company) each carry their
            own power spec — budget those once each vendor confirms hardware on site.
          </p>
          <div className="spec-cards">
            <div className="spec-card"><div className="l">Sliding doors (W42)</div><div className="v">2</div></div>
            <div className="spec-card"><div className="l">W42 peak / unit</div><div className="v">2.2 <small>A @24V</small></div></div>
            <div className="spec-card"><div className="l">Gate operators</div><div className="v">per <small>gate co.</small></div></div>
            <div className="spec-card"><div className="l">Add-on / 8DOORS</div><div className="v">per <small>vendor</small></div></div>
          </div>
          <div className="box warn">
            ⚠️&nbsp;
            <span>
              Size each 24 V supply for concurrent operation plus headroom; don&apos;t share one small
              PSU across doors and gates. Keep power for any egress-related gate / door on the
              protected / UPS circuit, and confirm each operator can be released or driven by hand on
              power loss.
            </span>
          </div>

          {/* ---- Open items ---- */}
          <div className="sec-head">
            <h2>Open items to confirm</h2>
            <span className="ln" />
            <span className="ct">before ordering</span>
          </div>
          <div className="items">
            <div className="item"><h4>Accessco site inspection</h4><p>Have Accessco inspect and confirm <b>which</b> doors get an add-on motor + UniFi Access, the motor model, and that its open trigger is a dry-contact / relay UniFi can drive (see wiring map).</p></div>
            <div className="item"><h4>8DOORS plan (L2 bedrooms ×4)</h4><p>8DOORS to plan the four Velto Arte leaves and confirm whether they can be supplied motorised; if so, the motor&apos;s control interface for UniFi — coordinate with Accessco. Flush-to-wall + concealed hinges constrain any surface-mounted retrofit.</p></div>
            <div className="item"><h4>Gate company — front + front-side gates</h4><p>Gate company to site-inspect and propose the gate operators, then confirm how UniFi Access triggers them (dry-contact / relay) and the safety beams.</p></div>
            <div className="item"><h4>UniFi installer — back gate</h4><p>UniFi installer to propose the back-gate access + operator scheme and how it ties into the same UniFi Access system / console as the front gates.</p></div>
            <div className="item"><h4>Sliding doors (L1 kitchen, L3 toilet)</h4><p>Confirm the W42 slide-rail kit suits each leaf&apos;s size / weight (≤350 kgf·cm) and that no UniFi is wanted — wave / button / occupancy control only.</p></div>
            <div className="item"><h4>One UniFi Access system</h4><p>Keep all credentialed openings (gates + any access doors) on one UniFi Access console so cards / schedules / logs are unified. Each Hub manages one door/gate.</p></div>
            <div className="item"><h4>Fail-safe — all indoor doors</h4><p>Specify <b>fail-safe</b> locks/operators on every indoor motorised door (de-energise to unlock); never fail-secure. On power / comms loss each door must open by hand. Confirm hand-release on every operator and that gates meet local fire code for egress.</p></div>
          </div>

          {/* ---- Spec sheet ---- */}
          <div className="sec-head">
            <h2>Manufacturer spec sheet</h2>
            <span className="ln" />
            <span className="ct">HDKJK007</span>
          </div>
          <p className="lead">
            Key diagrams from the W42 spec sheet — click to enlarge. The interface map drives the
            wiring above. The full sheet is translated to English on its own page.
          </p>
          <SpecImages items={specImgs} />
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
            <Link className="pdf-link" href="/w42-spec">📘 Read the spec sheet in English →</Link>
            <a className="pdf-link" href={asset("/doors/HDKJK007-W42-spec.pdf")} target="_blank" rel="noopener noreferrer">
              📄 Original PDF (Chinese)
            </a>
          </div>
        </div>
      </main>
    </DocChrome>
  );
}
