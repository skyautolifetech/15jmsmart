import Link from "next/link";
import DocChrome from "@/app/components/DocChrome";
import "./ha.css";

export const metadata = {
  title: "Home Automation Programming — Home Assistant Proposal — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * Owner-facing proposal: one Home Assistant brain programmed across
 *   every subsystem in the house. Costs as quoted: programming
 *   $30,000 (all-in-one), pre-configured Intel NUC $2,000, Zigbee
 *   repeater set 6 × $350, AI services subscription $5,000/month.
 *   Totals are computed from the line items.
 * ------------------------------------------------------------------ */

const fmt = (n: number) =>
  "$" + n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Line = { name: string; note?: string; qty: number; unit: number };
const oneTime: Line[] = [
  { name: "Home Assistant programming — all-in-one system", note: "full scope in section 04: integration of every subsystem, automation & scene library, dashboards, voice/AI, testing, documentation and training", qty: 1, unit: 30000 },
  { name: "Intel NUC mini PC — pre-configured", note: "the Home Assistant server: installed, hardened, backed up and ready to run 24/7", qty: 1, unit: 2000 },
  { name: "Zigbee repeater set", note: "whole-house Zigbee mesh coverage across basement → attic", qty: 6, unit: 350 },
];
const oneTimeTotal = oneTime.reduce((s, l) => s + l.qty * l.unit, 0);
const AI_MONTHLY = 5000;

const integrations = [
  { em: "🌐", h: "UniFi Network", p: "The 12-AP Wi-Fi 7 network becomes presence-aware — who is home, which room devices are in, and network health on the dashboard." },
  { em: "📹", h: "UniFi Protect (CCTV)", p: "All 16 cameras feed Home Assistant: AI person/vehicle events trigger automations, snapshots appear in notifications, and footage is one tap away." },
  { em: "🔑", h: "UniFi Access + gates", p: "6 access doors, main-gate LPR, intercom, rear-gate doorbell and exit buttons — unlock events drive welcome scenes and the entry log lives in one timeline." },
  { em: "💡", h: "Lighting (123 downlights + 31 cove zones)", p: "Every Flexify Concept downlight and cove circuit scene-addressable — warm–cool circadian schedules, per-room dimming, and one-tap moods." },
  { em: "🪟", h: "Curtains & blinds", p: "Motorised tracks integrated for sunrise/sunset schedules, rain response and scene participation (Movie = blackout, Morning = open)." },
  { em: "❄️", h: "ACMV / air-conditioning", p: "VRV zones scheduled by occupancy and time of day, with away-mode setback and per-room comfort targets from the wall tablet or phone." },
  { em: "🚪", h: "Motorised doors (W42) & gates", p: "The sliding-door openers and gate operators join the same automations — auto-open on approach, auto-lock at night, fail-safe rules respected." },
  { em: "🚨", h: "Safety sensors", p: "Smoke & CO alarms, leak and motion sensors: any trigger fires the emergency scene — every light on, sirens, phone alerts, HVAC off." },
  { em: "📦", h: "Parcel delivery system", p: "Locker events notify your phone with a camera snapshot; the courier flow at the gate is scripted end-to-end." },
  { em: "🏊", h: "Pool & outdoor", p: "Pool-deck lighting layers, pump/filtration schedules and the garden/façade lighting on astronomical-clock automations." },
  { em: "🔋", h: "Energy & EV", p: "Whole-house energy dashboard — per-circuit trends, EV-charging schedule, and standby-load hunting to keep bills honest." },
  { em: "🤖", h: "Robot-ready (future)", p: "The vacuum fleet and future robot lift integrate on the same platform — jobs scheduled per floor, triggered from scenes or voice." },
];

const scopes = [
  { h: "Discovery, architecture & network design", p: "Site survey of every subsystem, integration map, VLAN/security design with the UniFi network, and the naming/area scheme that keeps 500+ entities manageable." },
  { h: "Core platform build", p: "Home Assistant OS on the NUC: SSD storage, nightly encrypted backups, watchdog auto-recovery, UPS-aware shutdown, remote access hardened behind the UniFi gateway." },
  { h: "Zigbee mesh commissioning", p: "6 repeaters placed and meshed basement → attic, interference-checked against the 12 Wi-Fi APs, every battery/mains device enrolled and named." },
  { h: "Subsystem integrations", p: "Every system in section 03 integrated, entity-by-entity: UniFi (Network / Protect / Access), lighting, curtains, ACMV, doors & gates, sensors, parcel, pool, energy." },
  { h: "Automation & scene library", p: "The full library in section 05 — programmed, tuned on site with the family, and documented. Every automation has a manual override and a 'why did this happen' log." },
  { h: "Dashboards", p: "Per-floor and per-room dashboards for wall tablets and phones — one design language, camera tiles, lighting scenes, climate, energy and security at a glance." },
  { h: "Voice & AI assistant", p: "Natural-language control in every zone via the AI services layer — 'good night', 'is the back gate closed?', 'cool the study before 2pm'." },
  { h: "Security & presence logic", p: "Arm/disarm modes tied to UniFi Access identities, presence simulation on vacation, tamper and offline-device alerts." },
  { h: "Testing & commissioning", p: "Structured test pass over every automation and failure mode (power cut, internet down, sensor offline) before handover." },
  { h: "Documentation & training", p: "As-built integration map, entity register, runbook for common changes, and two on-site training sessions for the family and helper." },
  { h: "30-day tuning period", p: "Post-handover observation window: schedules and sensitivities adjusted to how the house is actually lived in." },
];

const scenes = [
  { sn: "🌅 Good Morning", p: "Curtains open room by room, lights fade in warm→cool, ACMV pre-conditions the bathrooms, the kettle circuit wakes, and the dashboard shows the day's first camera events." },
  { sn: "🚗 Welcome Home", p: "LPR reads your plate → gate opens → driveway and foyer light up → alarm disarms for recognised residents → ACMV resumes comfort mode." },
  { sn: "🌙 Good Night", p: "One phrase: every light off except night paths, curtains closed, doors and gates locked and verified, ACMV to sleep profile, alarm to night mode." },
  { sn: "🎬 Movie", p: "Family-room blackout — curtains close, lights to 5% warm, hallway kept navigable, doorbell switched to silent visual alerts on the TV/tablet." },
  { sn: "✈️ Vacation", p: "Presence simulation replays realistic lighting patterns, cameras raise sensitivity, leak/smoke alerts escalate to phone calls, and the house reports in daily." },
  { sn: "🌧️ Storm Response", p: "Rain or high wind: awnings/curtains protect interiors, outdoor circuits made safe, skylight/terrace warnings pushed to phones." },
  { sn: "🔥 Emergency", p: "Smoke/CO trigger: every light to full, sirens sound, escape-route paths lit, ACMV stopped, doors released fail-safe, everyone's phone rings with camera views." },
  { sn: "🧺 Helper Mode", p: "Scheduled access windows, laundry/utility scenes, and simplified wall-panel controls scoped to the working areas." },
];

export default function HomeAutomationPage() {
  return (
    <DocChrome slug="home-automation">
      <div className="doc-ha">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">🏠 Home Automation · Proposal</span>
            <h1>
              One Brain for the Whole House — <span className="ha-accent">Home Assistant</span>
            </h1>
            <p className="sub">
              A comprehensive programming proposal for 15 Jalan Merlimau: every system in the house —
              network, cameras, access, lighting, curtains, air-conditioning, doors, sensors, pool and
              energy — programmed into a single, private, all-in-one Home Assistant platform with an
              AI concierge on top.
            </p>
            <div className="meta">
              <span>📍 Novena, Singapore</span>
              <span>🧠 Platform: Home Assistant (local-first)</span>
              <span>💲 SGD · one-time {fmt(oneTimeTotal)} + {fmt(AI_MONTHLY)}/mth AI</span>
              <span>🤝 Prepared for Shirley & David</span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* 01 executive summary */}
            <div className="intro">
              <p>
                Dear Shirley and David, the house already has excellent systems on order — UniFi networking,
                cameras and door access; premium Flexify Concept lighting; motorised doors and gates;
                safety sensors; a parcel system. What it does not yet have is <b>one place where they
                all work together</b>. This proposal delivers that: a professionally programmed{" "}
                <b>Home Assistant</b> platform — the world&apos;s most capable smart-home software —
                running locally on a dedicated mini PC in your rack, integrating <b>every subsystem
                into one app, one wall tablet, one voice</b>.
              </p>
              <p>
                Home Assistant is <b>local-first and private</b>: your home keeps running even if the
                internet doesn&apos;t, your data stays in the house, and with 3,000+ integrations it is
                never locked to any single brand — the UniFi, lighting, curtain and aircon systems all
                speak to it natively. The <b>all-in-one programming package ({fmt(30000)})</b> covers
                the complete build: architecture, every integration, the automation and scene library,
                dashboards, voice/AI, testing, documentation and family training.
              </p>
              <div className="pillars">
                <div className="pillar"><div className="pi">🔒</div><div className="pt">Private & local</div><div className="pd">Runs in your rack — no cloud dependency for daily control.</div></div>
                <div className="pillar"><div className="pi">🧩</div><div className="pt">All-in-one</div><div className="pd">Every subsystem in one app, one dashboard, one voice.</div></div>
                <div className="pillar"><div className="pi">🗣️</div><div className="pt">AI concierge</div><div className="pd">Natural-language control and proactive intelligence.</div></div>
                <div className="pillar"><div className="pi">🔓</div><div className="pt">No lock-in</div><div className="pd">Open platform, 3,000+ integrations — grows with the house.</div></div>
              </div>
            </div>

            {/* 02 architecture */}
            <div className="sec-head">
              <h2>02 · System architecture</h2>
              <span className="ln" />
              <span className="ct">how it fits together</span>
            </div>
            <p className="lead">
              Three layers: a dedicated server as the brain, a whole-house Zigbee mesh alongside the
              existing wired/Wi-Fi backbone, and an AI services layer for voice and intelligence.
            </p>
            <div className="stack">
              <div className="layer brain">
                <div className="lt">The Brain</div>
                <div className="lb">
                  <div className="lh">Intel NUC mini PC — pre-configured ({fmt(2000)})</div>
                  <div className="ld">Rack-mounted next to the UniFi gear. Home Assistant OS, SSD storage, nightly encrypted backups, watchdog auto-restart and UPS-aware shutdown — sized to run 500+ entities with years of headroom.</div>
                </div>
              </div>
              <div className="layer mesh">
                <div className="lt">The Mesh</div>
                <div className="lb">
                  <div className="lh">Zigbee repeater set — 6 units ({fmt(350)} each)</div>
                  <div className="ld">A resilient Zigbee mesh from basement to attic for sensors, buttons and battery devices — placed and interference-checked against the 12 Wi-Fi access points, so every device has two strong routes home.</div>
                </div>
              </div>
              <div className="layer">
                <div className="lt">The Backbone</div>
                <div className="lb">
                  <div className="lh">Existing UniFi network (separate package)</div>
                  <div className="ld">Wired and Wi-Fi devices ride the UniFi backbone on their own secured VLAN. Cameras, access hubs, lighting host and wall tablets all reach the brain locally.</div>
                </div>
              </div>
              <div className="layer ai">
                <div className="lt">The AI Layer</div>
                <div className="lb">
                  <div className="lh">AI concierge services — subscription ({fmt(AI_MONTHLY)}/month)</div>
                  <div className="ld">Hosted AI models for natural-language voice/chat control, camera-event understanding and daily summaries, proactive automation suggestions, remote health monitoring and continuous tuning. Detailed in section 06.</div>
                </div>
              </div>
            </div>

            {/* 03 integrations */}
            <div className="sec-head">
              <h2>03 · What gets integrated</h2>
              <span className="ln" />
              <span className="ct">every subsystem, one platform</span>
            </div>
            <p className="lead">
              Everything already planned or installed at 15 Jalan Merlimau joins the platform — these
              are the twelve integration workstreams inside the programming package.
            </p>
            <div className="integrations">
              {integrations.map((i) => (
                <div className="integ" key={i.h}>
                  <div className="ih"><span className="em">{i.em}</span>{i.h}</div>
                  <p>{i.p}</p>
                </div>
              ))}
            </div>

            {/* 04 programming scope */}
            <div className="sec-head">
              <h2>04 · The programming package — {fmt(30000)}</h2>
              <span className="ln" />
              <span className="ct">all-in-one scope</span>
            </div>
            <p className="lead">
              One fixed price for the complete build. Eleven workstreams, from architecture to the
              30-day tuning period after handover — nothing billed by the hour, no surprise extras
              within this scope.
            </p>
            <div className="tbl-wrap">
              <table className="ha">
                <thead>
                  <tr><th style={{ width: 280 }}>Workstream</th><th>What&apos;s included</th></tr>
                </thead>
                <tbody>
                  {scopes.map((s) => (
                    <tr key={s.h}>
                      <td><b>{s.h}</b></td>
                      <td>{s.p}</td>
                    </tr>
                  ))}
                  <tr className="tot-row">
                    <td>All-in-one programming package</td>
                    <td className="num">{fmt(30000)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 05 scenes */}
            <div className="sec-head">
              <h2>05 · The automation & scene library</h2>
              <span className="ln" />
              <span className="ct">how the house behaves</span>
            </div>
            <p className="lead">
              A sample of the delivered library — each scene is programmed, walked through with the
              family on site, and tuned during the 30-day period. All scenes are editable after
              handover without any programming knowledge.
            </p>
            <div className="scenes">
              {scenes.map((s) => (
                <div className="scene" key={s.sn}>
                  <div className="sn">{s.sn}</div>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>

            {/* 06 AI subscription */}
            <div className="sec-head">
              <h2>06 · AI concierge services — {fmt(AI_MONTHLY)}/month</h2>
              <span className="ln" />
              <span className="ct">subscription</span>
            </div>
            <p className="lead">
              The intelligence layer on top of the automation platform — a managed subscription that
              keeps the house conversational, watchful and continuously improving.
            </p>
            <div className="integrations">
              <div className="integ"><div className="ih"><span className="em">🗣️</span>Natural-language control</div><p>Speak or type naturally in every zone — &ldquo;dim the dining room a little&rdquo;, &ldquo;did anyone come to the gate today?&rdquo;, &ldquo;close everything downstairs&rdquo;. Multi-language, family-voice aware.</p></div>
              <div className="integ"><div className="ih"><span className="em">👁️</span>Camera intelligence</div><p>AI review of Protect camera events: rich descriptions instead of raw motion alerts, daily digest of what happened, instant flagging of the unusual.</p></div>
              <div className="integ"><div className="ih"><span className="em">💡</span>Proactive suggestions</div><p>The system learns the household's patterns and proposes refinements — schedules that drift, rooms cooled when empty, lights burning at 3am.</p></div>
              <div className="integ"><div className="ih"><span className="em">🩺</span>Managed monitoring</div><p>Round-the-clock health monitoring of the platform: offline devices, failing batteries, stuck automations — found and fixed, usually before you notice.</p></div>
              <div className="integ"><div className="ih"><span className="em">🔄</span>Updates & tuning</div><p>Home Assistant and integration updates tested and applied for you, plus ongoing automation changes on request — the library keeps evolving with the family.</p></div>
              <div className="integ"><div className="ih"><span className="em">📞</span>Priority support</div><p>A direct line for changes and questions, with remote resolution for most requests the same day.</p></div>
            </div>
            <div className="box info">
              ℹ️&nbsp;
              <span>
                The AI layer is designed to <b>degrade gracefully</b>: if the subscription or internet
                is ever paused, every scene, schedule, dashboard and manual control keeps working
                locally — you lose the concierge, never the house.
              </span>
            </div>

            {/* 07 investment */}
            <div className="sec-head">
              <h2>07 · Investment summary</h2>
              <span className="ln" />
              <span className="ct">one-time + subscription</span>
            </div>
            <div className="tbl-wrap">
              <table className="ha">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className="num">Qty</th>
                    <th className="num">Unit price</th>
                    <th className="num">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="grp"><td colSpan={4}>One-time — platform &amp; programming</td></tr>
                  {oneTime.map((l) => (
                    <tr key={l.name}>
                      <td>{l.name}{l.note && <span className="sub">{l.note}</span>}</td>
                      <td className="num">{l.qty}</td>
                      <td className="num">{fmt(l.unit)}</td>
                      <td className="num">{fmt(l.qty * l.unit)}</td>
                    </tr>
                  ))}
                  <tr className="tot-row">
                    <td colSpan={3}>One-time total</td>
                    <td className="num">{fmt(oneTimeTotal)}</td>
                  </tr>
                  <tr className="grp"><td colSpan={4}>Recurring — intelligence layer</td></tr>
                  <tr>
                    <td>AI concierge services subscription<span className="sub">voice/chat AI, camera intelligence, monitoring, updates &amp; priority support (section 06)</span></td>
                    <td className="num">1</td>
                    <td className="num">{fmt(AI_MONTHLY)}/mth</td>
                    <td className="num">{fmt(AI_MONTHLY)}/mth</td>
                  </tr>
                  <tr className="rec-row">
                    <td colSpan={3}>Recurring total ({fmt(AI_MONTHLY * 12)}/year)</td>
                    <td className="num">{fmt(AI_MONTHLY)}/mth</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="box warn">
              ⚠️&nbsp;
              <span>
                <b>Assumptions &amp; exclusions.</b> Prices as quoted; GST treatment to be confirmed.
                The devices themselves (UniFi equipment, luminaires, curtain motors, door operators,
                sensors) are supplied under their own packages — this proposal covers the automation
                platform, hardware listed above and all programming. Structured cabling excluded.
                Subscription is month-to-month after the first year and can be paused without losing
                local control.
              </span>
            </div>

            {/* 08 phasing */}
            <div className="sec-head">
              <h2>08 · Delivery plan</h2>
              <span className="ln" />
              <span className="ct">four phases</span>
            </div>
            <div className="phases">
              <div className="phase"><div className="pn">1</div><div className="pb">
                <div className="pt">Architecture &amp; platform (weeks 1–2)</div>
                <div className="pd">NUC installed in the rack, Home Assistant hardened, VLANs and backups in place, Zigbee mesh up on all levels.</div>
                <div className="pm">Milestone: platform live, mesh verified basement → attic.</div>
              </div></div>
              <div className="phase"><div className="pn">2</div><div className="pb">
                <div className="pt">Integrations (weeks 3–6)</div>
                <div className="pd">Every subsystem integrated and named: UniFi, lighting, curtains, ACMV, doors &amp; gates, sensors, parcel, pool, energy.</div>
                <div className="pm">Milestone: every device visible and controllable from one dashboard.</div>
              </div></div>
              <div className="phase"><div className="pn">3</div><div className="pb">
                <div className="pt">Automations, dashboards &amp; AI (weeks 7–9)</div>
                <div className="pd">Scene library programmed and walked through with the family; per-floor dashboards on wall tablets; voice/AI concierge live in every zone.</div>
                <div className="pm">Milestone: the house runs itself — scenes, schedules, security logic.</div>
              </div></div>
              <div className="phase"><div className="pn">4</div><div className="pb">
                <div className="pt">Commissioning, training &amp; tuning (weeks 10–14)</div>
                <div className="pd">Full failure-mode test pass, documentation handover, two training sessions, then the 30-day live-in tuning window.</div>
                <div className="pm">Milestone: sign-off — with the AI subscription carrying support forward.</div>
              </div></div>
            </div>

            {/* CTA */}
            <div className="cta">
              <h3>Ready to give the house one brain?</h3>
              <p>
                Everything you&apos;re installing — UniFi security, Flexify lighting, motorised doors,
                sensors — multiplies in value when it works together. The all-in-one programming
                package makes that happen once, properly, with documentation and training so the
                family truly owns it.
              </p>
              <div className="steps">
                <div className="step"><div className="n">STEP 1</div><h4>Confirm scope</h4><p>Walk through the integrations and scene library; lock the device list per package.</p></div>
                <div className="step"><div className="n">STEP 2</div><h4>Approve &amp; schedule</h4><p>Sign off; the NUC is pre-configured off-site while first-fix completes.</p></div>
                <div className="step"><div className="n">STEP 3</div><h4>Build &amp; handover</h4><p>Four phases, ~14 weeks, ending in training and the 30-day tuning period.</p></div>
              </div>
            </div>

            <div className="box info">
              ℹ️&nbsp;
              <span>
                Related documents:{" "}
                <Link href="/unifi-bom" style={{ fontWeight: 700 }}>UniFi Smart-Home Proposal</Link> ·{" "}
                <Link href="/lighting-proposal" style={{ fontWeight: 700 }}>Lighting Design Proposal</Link> ·{" "}
                <Link href="/motorised-doors" style={{ fontWeight: 700 }}>Motorised Doors &amp; Gates</Link> ·{" "}
                <Link href="/electrical-costing" style={{ fontWeight: 700 }}>Electrical Preliminary Costing</Link>
              </span>
            </div>
          </div>
        </main>
      </div>
    </DocChrome>
  );
}
