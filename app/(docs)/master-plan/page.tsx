import Link from "next/link";
import DocChrome from "@/app/components/DocChrome";
import "./master.css";

export const metadata = {
  title: "The Master Plan — Smart Home Architecture — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * The architect's master plan: one document that states the philosophy,
 * the technology stack (Home Assistant · Yeelight Pro · UniFi ·
 * zigbee2mqtt · wired-first · robotics · AI), the scope areas, the
 * per-floor programme, the budget roll-up and the roadmap — and links
 * every detailed document on this site.
 * ------------------------------------------------------------------ */

const layers = [
  { n: "L0", h: "Structured wiring backbone", d: "Cat 6A to every AP, camera, tablet and workpoint; dedicated containment and a central rack. Copper is the most reliable radio — everything that can be wired, is wired.", tech: "Wired-first" },
  { n: "L1", h: "Network, security & access", d: "UniFi end-to-end: Wi-Fi 7 across 12 APs, PoE switching, Protect cameras with AI detections, Access on 6 doors plus gate LPR, intercom and doorbell — one console, one identity system.", tech: "UniFi" },
  { n: "L2", h: "Compute core", d: "Home Assistant on a pre-configured Intel NUC in the rack — the single local-first brain that owns every automation, dashboard and integration. Nightly encrypted backups, UPS-aware, watchdog-supervised.", tech: "Home Assistant" },
  { n: "L3", h: "Device fabric", d: "zigbee2mqtt running a whole-house Zigbee mesh — PoE coordinator plus 6 repeaters, basement to attic — for sensors, buttons, valves and battery devices; Matter-ready for whatever arrives next.", tech: "zigbee2mqtt" },
  { n: "L4", h: "Lighting", d: "Yeelight Pro scene control over Flexify Concept premium luminaires — 123 anti-flicker, CRI 93+ downlights and 31 cove zones, warm–cool circadian schedules, every layer independently dimmable.", tech: "Yeelight Pro" },
  { n: "L5", h: "Comfort & interiors", d: "VRV air-conditioning zoned by occupancy, motorised curtains and blinds, W42 door operators on the sliding doors, water-leak sensing with auto shut-off, irrigation on weather-aware schedules.", tech: "Zigbee · Wired" },
  { n: "L6", h: "Robotics", d: "A robot-ready house: per-floor vacuum fleet, a dedicated robot lift connecting basement to attic, UWB navigation infrastructure and door/gate integration — designed in now, deployed in phases.", tech: "Robot-ready" },
  { n: "L7", h: "AI intelligence", d: "An AI concierge over the whole platform: natural-language voice in every zone, camera-event understanding and daily digests, proactive suggestions and managed monitoring.", tech: "AI concierge" },
];

const areas = [
  { t: "Smart Devices", c: "40+", p: "Lighting, climate & air quality, blinds & curtains, water & irrigation, access & entry, appliances." },
  { t: "Electrical", c: "18", p: "Smart DB metering, per-circuit energy, EV charging, surge protection, UPS-backed critical circuits." },
  { t: "AI Systems", c: "14", p: "Voice assistants, camera intelligence, presence learning, health dashboards, concierge automations." },
  { t: "Network & WiFi", c: "22", p: "Wi-Fi 7 APs, PoE switching, VLAN security, fibre backbone, 5G backup, remote access." },
  { t: "Safety & Security", c: "28", p: "Surveillance, intrusion detection, life safety — smoke/CO, leak, sirens, fail-safe egress." },
  { t: "Home Office", c: "20", p: "Video-call lighting, AV, UPS, network QoS, presence-aware comfort for serious work-from-home." },
  { t: "Robotics", c: "10", p: "Vacuum fleet, robot lift, lawn robot, future humanoid — with charging and navigation infrastructure." },
  { t: "Electronics", c: "24", p: "Multi-room AV, control interfaces, scene remotes, wall tablets, kitchen & wellness devices." },
];

const floors = [
  { f: "Basement", b: <><b>Entertainment & utility.</b> Family/entertainment zone with cinema-grade scenes, golf simulator, wine cellar climate watch, laundry with per-machine leak + energy sensing, helper's quarters, local DB resets, robot-vacuum dock and lift access.</> },
  { f: "Level 1", b: <><b>Arrival & living.</b> LPR-driven gate arrival, foyer welcome scenes, layered living/dining lighting, wet & dry kitchen task light and appliance control, parcel-locker flow at the gate, pool-deck lighting and pump schedules, W42 sliding door.</> },
  { f: "Level 2", b: <><b>Bedrooms.</b> Four bedrooms with UniFi Access on every door, per-room circadian lighting, bedside scene control, motorised curtains, AC zoned per occupant, 8DOORS leaves integrated as they land.</> },
  { f: "L3 / Attic", b: <><b>Master suite, gym & flex</b> (Level 3 and the attic are the same floor). Master bedroom + toilet with W42 sliding door, wake-up curtain + light choreography, ensuite mirror scenes, wardrobe humidity watch, private AV — plus the track-lit gym with workout scenes, AQ-triggered ventilation, the robot-lift head station and roof-terrace / skylight weather automation.</> },
  { f: "Outdoor", b: <><b>Grounds.</b> Façade & garden astro-clock lighting, irrigation with rain-skip and soil sensors, gate operators front/side/back, perimeter cameras and future lawn robot.</> },
];

const scenes = [
  { sn: "🚗 Arrive", p: "Plate read at the gate → gate opens → driveway, porch and foyer rise → alarm stands down for residents → AC resumes → your dashboard greets you by name." },
  { sn: "🌅 Morning", p: "Curtains and light choreograph per room on the circadian clock; kitchen task light and news brief ready as the first person reaches Level 1." },
  { sn: "🌙 Night", p: "One phrase: house sweeps itself — locks verified, gates confirmed, lights collapse to night paths, AC to sleep, cameras to high-sensitivity." },
  { sn: "🛡️ Away", p: "Presence simulation, camera AI on alert, water main ready to shut on any leak, every event summarised to your phone daily." },
  { sn: "🔥 Life safety", p: "Smoke/CO anywhere: full illumination, sirens, doors released fail-safe, HVAC stopped, family phones ring with live camera views." },
  { sn: "🤖 Housekeeping", p: "Vacuum fleet runs floor by floor when rooms empty; the robot lift moves machines between levels; the house cleans on your calendar, not in your way." },
];

const budget = [
  { item: "UniFi — network, CCTV, access, gates & sensors", link: "/unifi-bom", note: "smart-home proposal, inc-GST (rev)", val: "$84,822.71" },
  { item: "Lighting — Flexify Concept luminaires (hardware)", link: "/lighting-proposal", note: "123 downlights counted (may reach ~200) + cove, indicative retail", val: "~$24,952" },
  { item: "Electrical works — preliminary quotation", link: "/electrical-costing", note: "inc-GST; planning envelope up to ~$124k", val: "$82,469.40" },
  { item: "Home Assistant — programming & platform", link: "/home-automation", note: "one-time; scope-dependent", val: "~$30k–50k" },
];

function ArchFlowDiagram() {
  const box = { fill: "#ffffff", stroke: "#dce6f2", rx: 12 } as const;
  return (
    <div className="diagram">
      <svg viewBox="0 0 960 320" role="img" aria-label="System data-flow: devices feed Home Assistant, which drives dashboards, voice AI and automations">
        {/* sources */}
        <rect x="16" y="36" width="240" height="86" {...box} strokeWidth="1.5" />
        <text x="136" y="66" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f1e33">Zigbee devices</text>
        <text x="136" y="88" textAnchor="middle" fontSize="11.5" fill="#5a6b82">sensors · buttons · valves · remotes</text>
        <text x="136" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7c3aed">via zigbee2mqtt mesh</text>

        <rect x="16" y="188" width="240" height="86" {...box} strokeWidth="1.5" />
        <text x="136" y="218" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f1e33">UniFi platform</text>
        <text x="136" y="240" textAnchor="middle" fontSize="11.5" fill="#5a6b82">cameras · door access · network</text>
        <text x="136" y="258" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">wired-first backbone</text>

        {/* arrows in */}
        <path d="M256 79 C 320 79, 330 128 388 146" fill="none" stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr)" />
        <path d="M256 231 C 320 231, 330 184 388 166" fill="none" stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr)" />

        {/* brain */}
        <rect x="392" y="108" width="216" height="96" rx="14" fill="#0f1e33" />
        <text x="500" y="146" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">HOME ASSISTANT</text>
        <text x="500" y="168" textAnchor="middle" fontSize="11.5" fill="#b9c6dd">Intel NUC · local-first brain</text>
        <text x="500" y="186" textAnchor="middle" fontSize="11.5" fill="#7dd3fc">every automation lives here</text>

        {/* arrows out */}
        <path d="M608 128 C 660 110, 660 84 704 76" fill="none" stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr)" />
        <path d="M608 156 L 704 156" fill="none" stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr)" />
        <path d="M608 184 C 660 202, 660 228 704 236" fill="none" stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr)" />

        {/* outputs */}
        <rect x="708" y="40" width="236" height="66" {...box} strokeWidth="1.5" />
        <text x="826" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f1e33">Dashboards &amp; wall tablets</text>
        <text x="826" y="88" textAnchor="middle" fontSize="11" fill="#5a6b82">per-floor · per-room</text>
        <rect x="708" y="124" width="236" height="66" {...box} strokeWidth="1.5" />
        <text x="826" y="152" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f1e33">Voice + AI concierge</text>
        <text x="826" y="172" textAnchor="middle" fontSize="11" fill="#5a6b82">natural language, every zone</text>
        <rect x="708" y="208" width="236" height="66" {...box} strokeWidth="1.5" />
        <text x="826" y="236" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f1e33">Scenes &amp; automations</text>
        <text x="826" y="256" textAnchor="middle" fontSize="11" fill="#5a6b82">lighting · climate · security · robots</text>

        <defs>
          <marker id="mp-arr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0,0 L9,4.5 L0,9 z" fill="#b8860b" />
          </marker>
        </defs>
      </svg>
      <div className="diagram-cap">
        <b>How the house thinks.</b> Every device — Zigbee via zigbee2mqtt, everything else via the
        UniFi backbone — reports into one local Home Assistant brain, which drives the dashboards,
        the voice/AI concierge and every scene and automation. No cloud in the control path.
      </div>
    </div>
  );
}

function ArrivalFlowDiagram() {
  const steps = [
    ["🚗", "Car arrives", "at the main gate"],
    ["📷", "LPR reads plate", "UniFi AI camera"],
    ["🔓", "Gate opens", "UniFi Access verifies"],
    ["🧠", "HA fires \u201cArrive\u201d", "Home Assistant scene"],
    ["💡", "House is ready", "lights · AC · alarm off"],
  ];
  return (
    <div className="diagram">
      <svg viewBox="0 0 960 130" role="img" aria-label="Arrival automation flow from licence-plate read to welcome scene">
        {steps.map(([em, t, d], i) => {
          const x = 8 + i * 194;
          return (
            <g key={t}>
              <rect x={x} y="22" width="162" height="86" rx="12" fill={i === 4 ? "#fffbeb" : "#ffffff"} stroke={i === 4 ? "#fde68a" : "#dce6f2"} strokeWidth="1.5" />
              <text x={x + 81} y="52" textAnchor="middle" fontSize="18">{em}</text>
              <text x={x + 81} y="74" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f1e33">{t}</text>
              <text x={x + 81} y="92" textAnchor="middle" fontSize="10.5" fill="#5a6b82">{d}</text>
              {i < 4 && <path d={`M${x + 166} 65 L${x + 188} 65`} stroke="#b8860b" strokeWidth="2.5" markerEnd="url(#mp-arr2)" />}
            </g>
          );
        })}
        <defs>
          <marker id="mp-arr2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0,0 L9,4.5 L0,9 z" fill="#b8860b" />
          </marker>
        </defs>
      </svg>
      <div className="diagram-cap">
        <b>One signature flow, end to end.</b> The arrival experience is four systems co-operating in
        under five seconds — the pattern every scene in the library follows.
      </div>
    </div>
  );
}

export default function MasterPlanPage() {
  return (
    <DocChrome slug="master-plan">
      <div className="doc-mp">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">🏛️ AutoLifeTech · Smart Home Architect</span>
            <h1>
              The <span className="mp-accent">Master Plan</span> — Smart Home Architecture
            </h1>
            <p className="sub">
              The complete architecture for 15 Jalan Merlimau — one wired-first, local-first,
              AI-native platform spanning eight system layers, an estimated ~300 smart devices and every floor
              from basement to attic. This page is the map; every detailed document on this site
              hangs off it.
            </p>
            <div className="meta">
              <span>📍 Novena, Singapore</span>
              <span>🧠 Home Assistant · Yeelight Pro · UniFi · zigbee2mqtt</span>
              <span>🤖 Robot-ready · AI concierge</span>
              <span>🏠 Landed residential — full bespoke integration</span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* 01 architect's brief */}
            <div className="brief">
              <p>
                Most &ldquo;smart homes&rdquo; are a bag of apps — one per brand, none talking to the
                others, all dead the day a cloud service shuts. This house is architected differently:
                <b> one platform, engineered like building services</b>. The wiring is designed before
                the gadgets. The brain is local. The standards are open. Every subsystem — security,
                lighting, climate, water, doors, robots — plugs into the same nervous system and can be
                replaced without ripping out the rest. Above all it is <b>designed for
                practicality</b> — dependable daily living across an estimated <b>~300 smart
                devices</b>, not gadget novelty.
              </p>
              <p>
                The result is a house that is <b>faster than the cloud, private by construction, and
                still upgradeable in 2040</b> — with an AI concierge on top rather than underneath, so
                intelligence is a layer you can evolve, never a dependency you can&apos;t escape.
              </p>
              <div className="principles">
                <div className="prin"><div className="pi">🔌</div><div className="pt">Wired first</div><div className="pd">Copper for everything permanent and critical; radio only where it earns its place.</div></div>
                <div className="prin"><div className="pi">🏠</div><div className="pt">Local first</div><div className="pd">The house runs itself with the internet down. Cloud is a feature, not a crutch.</div></div>
                <div className="prin"><div className="pi">🔓</div><div className="pt">Open standards</div><div className="pd">Home Assistant, Zigbee, MQTT, Matter — no brand can hold the home hostage.</div></div>
                <div className="prin"><div className="pi">🤖</div><div className="pt">Robot & AI native</div><div className="pd">Navigation, charging, doors and lift designed in now — robots arrive in phases.</div></div>
              </div>
            </div>

            {/* 02 the stack */}
            <div className="sec-head">
              <h2>02 · The eight-layer stack</h2>
              <span className="ln" />
              <span className="ct">the architecture</span>
            </div>
            <p className="lead">
              Every technology has one job, chosen deliberately: UniFi carries and secures, Home
              Assistant thinks, zigbee2mqtt senses, Yeelight Pro lights, and the AI layer speaks.
              Layers can each be serviced or upgraded independently.
            </p>
            <div className="stack">
              {layers.map((l) => (
                <div className="layer" key={l.n}>
                  <div className="ln2">{l.n}</div>
                  <div className="lb">
                    <div className="lh">{l.h}</div>
                    <div className="ld">{l.d}</div>
                  </div>
                  <span className="tech">{l.tech}</span>
                </div>
              ))}
            </div>

            <ArchFlowDiagram />

            {/* 03 scope areas */}
            <div className="sec-head">
              <h2>03 · Scope areas — ~300 smart devices (estimated)</h2>
              <span className="ln" />
              <span className="ct">from the device planning list</span>
            </div>
            <p className="lead">
              The full planning inventory spans eight scope areas — 176+ distinct device types, an estimated <b>~300 installed smart devices</b> in total. The complete card-by-card device
              list — protocols, placement and behaviour per device — is on the{" "}
              <Link href="/smart-home-plan" style={{ fontWeight: 700, color: "#92400e" }}>Smart Device Planning List</Link>.
            </p>
            <div className="areas">
              {areas.map((a) => (
                <div className="area" key={a.t}>
                  <div className="ah"><span className="at">{a.t}</span><span className="ac">{a.c}</span></div>
                  <p>{a.p}</p>
                </div>
              ))}
            </div>

            {/* 04 per-floor programme */}
            <div className="sec-head">
              <h2>04 · The per-floor programme</h2>
              <span className="ln" />
              <span className="ct">basement → attic → grounds</span>
            </div>
            <div className="floors">
              {floors.map((f) => (
                <div className="floor" key={f.f}>
                  <div className="fl">{f.f}</div>
                  <div className="fb">{f.b}</div>
                </div>
              ))}
            </div>

            {/* 05 how it behaves */}
            <div className="sec-head">
              <h2>05 · How the house behaves</h2>
              <span className="ln" />
              <span className="ct">signature scenes</span>
            </div>
            <p className="lead">
              Automation is choreography, not gadgets. A sample of the signature behaviours — the full
              library is specified in the <Link href="/home-automation" style={{ fontWeight: 700, color: "#92400e" }}>Home Assistant programming proposal</Link>.
            </p>
            <ArrivalFlowDiagram />
            <div className="scenes">
              {scenes.map((s) => (
                <div className="scene" key={s.sn}>
                  <div className="sn">{s.sn}</div>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>

            {/* 06 budget roll-up */}
            <div className="sec-head">
              <h2>06 · Programme budget — roll-up</h2>
              <span className="ln" />
              <span className="ct">indicative, linked to detail</span>
            </div>
            <p className="lead">
              Headline figures from the detailed proposals on this site. Each line links to its full
              itemised document — figures are indicative and carry the caveats stated on those pages.
            </p>
            <div className="tbl-wrap">
              <table className="mp">
                <thead>
                  <tr><th>Package</th><th className="num">Headline</th></tr>
                </thead>
                <tbody>
                  {budget.map((b) => (
                    <tr key={b.item}>
                      <td>
                        <Link href={b.link}>{b.item}</Link>
                        <span className="sub">{b.note}</span>
                      </td>
                      <td className="num">{b.val}</td>
                    </tr>
                  ))}
                  <tr className="tot-row">
                    <td>AI concierge as a service — recurring</td>
                    <td className="num">see separate proposal</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="box info">
              ℹ️&nbsp;
              <span>
                <b>Read the caveats where they live.</b> The electrical figure is a preliminary quote
                that could run ~50% higher (missing sockets, LAN and audio cabling, DB enlargement);
                lighting is indicative retail before installation; gate PSU and several sensor prices
                are TBC. This table is a compass, not a contract.
              </span>
            </div>

            {/* 07 roadmap */}
            <div className="sec-head">
              <h2>07 · Delivery roadmap</h2>
              <span className="ln" />
              <span className="ct">phased with the build</span>
            </div>
            <div className="phases">
              <div className="phase"><div className="pn">1</div><div className="pb">
                <div className="pt">Infrastructure — while walls are open</div>
                <div className="pd">Structured cabling, containment, DB provisioning, rack build, gate/door conduits, Zigbee mesh backbone. Everything that is painful later is done now.</div>
              </div></div>
              <div className="phase"><div className="pn">2</div><div className="pb">
                <div className="pt">Systems — as trades complete</div>
                <div className="pd">UniFi network/cameras/access live; lighting commissioned zone by zone; curtains, ACMV and water systems on the fabric; sensors enrolled via zigbee2mqtt.</div>
              </div></div>
              <div className="phase"><div className="pn">3</div><div className="pb">
                <div className="pt">Intelligence — before move-in</div>
                <div className="pd">Home Assistant programming: integrations, scene library, dashboards, voice/AI concierge, failure-mode testing, family training and the 30-day tuning window.</div>
              </div></div>
              <div className="phase"><div className="pn">4</div><div className="pb">
                <div className="pt">Robotics & evolution — living in</div>
                <div className="pd">Vacuum fleet, robot lift fit-out and future humanoid onboarding on the prepared infrastructure; the AI layer keeps learning; the platform keeps growing.</div>
              </div></div>
            </div>

            {/* 08 document index */}
            <div className="sec-head">
              <h2>08 · The document set</h2>
              <span className="ln" />
              <span className="ct">everything hangs off this plan</span>
            </div>
            <div className="tbl-wrap">
              <table className="mp">
                <thead><tr><th>Document</th><th>What it covers</th></tr></thead>
                <tbody>
                  <tr><td><Link href="/smart-home-plan">Smart Device Planning List</Link></td><td>The 176+ device inventory across all eight scope areas, protocol-tagged.</td></tr>
                  <tr><td><Link href="/home-automation">Home Assistant Programming Proposal</Link></td><td>The brain: platform, integrations, scene library, dashboards, AI concierge, delivery plan.</td></tr>
                  <tr><td><Link href="/unifi-bom">UniFi Smart-Home Proposal</Link></td><td>Network, CCTV, door access, gates, LPR, intercom and safety sensors with itemised pricing.</td></tr>
                  <tr><td><Link href="/lighting-proposal">Lighting Design Proposal &amp; Schedule</Link> · <Link href="/stair-lighting">Stair Plan (OLD)</Link></td><td>The combined layered lighting design + full per-floor schedule on Flexify Concept with Yeelight Pro control; the old stair plan is retained for reference.</td></tr>
                  <tr><td><Link href="/electrical">Electrical Review</Link> · <Link href="/electrical-costing">Preliminary Costing</Link></td><td>The independent SLD/workmanship review, remediation list and anonymised quote transcription.</td></tr>
                  <tr><td><Link href="/motorised-doors">Motorised Doors &amp; Gates</Link> · <Link href="/w42-spec">W42 Spec (EN)</Link></td><td>Every motorised opening, ownership, wiring to UniFi Access, and the translated operator datasheet.</td></tr>
                  <tr><td><Link href="/gate-entrance">Gate &amp; Entrance</Link> · <Link href="/parcel-final">Parcel Plan</Link></td><td>The arrival experience: gate access methods and the parcel-delivery system end to end.</td></tr>
                  <tr><td><Link href="/robotics">The Robotic Home</Link></td><td>Vacuum fleet, robot lift and humanoid-readiness — the forward plan this architecture prepares for.</td></tr>
                  <tr><td><Link href="/wiring">Future-Proof Wiring Guide</Link></td><td>The cabling bible: Cat6A/fibre/AV/control standards underpinning layer L0.</td></tr>
                  <tr><td><Link href="/acmv-analysis">ACMV Analysis</Link> · <Link href="/pool-area">Pool Area Plan</Link> · <Link href="/curtain">Curtain Review</Link></td><td>Comfort systems: cooling capacity, the pool deck services, and the window-treatment audit.</td></tr>
                  <tr><td><Link href="/ai-services">SKY&apos;s AI Team — Special Services</Link></td><td>The flexible monthly retainer behind the AI layer — renovation support, knowledge base, vendor management, home-business &amp; marketing services.</td></tr>
                  <tr><td><Link href="/vendors">Vendors &amp; Contacts Directory</Link></td><td>Every project vendor and contact in one table — active workstreams plus the original-build vendor list.</td></tr>
                  <tr><td><Link href="/gallery">Site Photos</Link></td><td>156 on-site progress photos, month by month.</td></tr>
                </tbody>
              </table>
            </div>

            <div className="box info">
              🏛️&nbsp;
              <span>
                <b>AutoLifeTech · Smart Home Architect.</b> This master plan is a living document — it
                is updated as vendor packages are confirmed and the build progresses, and every change
                flows down into the detailed documents above.
              </span>
            </div>
          </div>
        </main>
      </div>
    </DocChrome>
  );
}
