import { Fragment } from "react";
import DocChrome from "@/app/components/DocChrome";
import { asset } from "@/app/lib/basePath";
import "./bom.css";

export const metadata = {
  title: "UniFi Smart-Home Proposal — Network · CCTV · Access · Sensors — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * Owner-facing smart-home proposal for 15 Jalan Merlimau, built on the
 *   UniFi platform. Organised into systems (Network, CCTV, Access,
 *   Sensors) with short product videos and per-system benefits, plus an
 *   optional add-ons section (fibre backbone, 5G backup). The UDM Pro
 *   Max gateway is removed (a UDM SE was bought separately). All figures
 *   in SGD, ex-GST unless stated. GST shown at 9%. Excludes structured
 *   cabling works.
 * ------------------------------------------------------------------ */

const GST = 0.09;
const PROJECT_MGMT = 16000;

type Line = { name: string; note?: string; qty: number; unit: number; tbc?: boolean; oldQty?: number; oldUnit?: number; omitted?: boolean };
type Block = { label: string; lines: Line[] }; // Equipment / Installation
type SubSystem = { name?: string; blocks: Block[] };
type System = {
  key: string;
  title: string;
  icon: string;
  brand: string;
  blurb: string;
  highlights: string[]; // owner-facing "what you get"
  videos?: string[]; // YouTube IDs shown after the section header
  subs: SubSystem[];
};

const fmt = (n: number) =>
  "$" + n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const lineTotal = (l: Line) => (l.tbc || l.omitted ? 0 : l.qty * l.unit);
const blockTotal = (b: Block) => b.lines.reduce((s, l) => s + lineTotal(l), 0);
const subTotal = (s: SubSystem) => s.blocks.reduce((sum, b) => sum + blockTotal(b), 0);
const systemTotal = (sys: System) => sys.subs.reduce((sum, s) => sum + subTotal(s), 0);
// equipment vs installation split (Equipment = first block of each sub)
const sysEquip = (sys: System) =>
  sys.subs.reduce((sum, s) => sum + (s.blocks[0] ? blockTotal(s.blocks[0]) : 0), 0);
const sysInstall = (sys: System) => systemTotal(sys) - sysEquip(sys);

const systems: System[] = [
  {
    key: "network",
    title: "UniFi Network / WiFi",
    icon: "🌐",
    brand: "Ubiquiti · UniFi",
    blurb:
      "The foundation everything else runs on — a fast, reliable home network. Wi-Fi 7 access points give strong, seamless coverage in every room, the rack and switching keep wired devices (CCTV, TVs, work-from-home) running cleanly, and the whole thing is managed from one simple app. The UDM Pro Max gateway has been removed, as a UDM SE was purchased separately.",
    highlights: [
      "Whole-home Wi-Fi 7 — no dead spots",
      "Wired backbone for 4K streaming & work-from-home",
      "One app to see and manage every device",
    ],
    videos: ["2Drhh1Xk0oM"],
    subs: [
      {
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "UniFi Pro XG 48 PoE", qty: 1, unit: 3800 },
              { name: "UniFi U7-Pro XGS", qty: 10, oldQty: 12, unit: 460 },
              { name: "Toolless Mini Rack", qty: 1, unit: 400 },
              { name: "24-Port Blank Keystone Patch Panel", qty: 2, unit: 45 },
              { name: "CAT6A Keystone Coupler 12-Pack", qty: 4, unit: 75 },
              { name: "UniFi Premium Patch Cable 24-Pack", qty: 2, unit: 150 },
              { name: "UniFi Direct Access Cable", qty: 3, unit: 49 },
            ],
          },
          {
            label: "M&E installation works",
            lines: [
              { name: "Cable Testing", note: "Fluke cable testing with report generation", qty: 12, unit: 80 },
              { name: "M&E AP mounting works", qty: 12, unit: 80 },
              { name: "PS — Engineer resources for WiFi deployment", qty: 1, unit: 4500 },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "cctv",
    title: "UniFi CCTV (Protect)",
    icon: "📹",
    brand: "Ubiquiti · UniFi Protect",
    blurb:
      "Round-the-clock eyes on the house, inside and out. A mix of AI Dome, G6 Dome and AI Theta cameras covers the grounds, entrances and key interior spaces, with smart person/vehicle detection that sends alerts to your phone. Footage records locally to the recorder — with no monthly cloud subscription.",
    highlights: [
      "24/7 AI camera coverage, inside & out",
      "Smart person / vehicle alerts to your phone",
      "Local recording — no monthly cloud fees",
    ],
    videos: ["XzpgHPmlMjk"],
    subs: [
      {
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "UniFi Network Video Recorder (NVR)", qty: 1, unit: 735 },
              { name: "UniFi Video Camera, AI Dome", qty: 6, unit: 600 },
              { name: "UniFi Video Camera, G6 Dome", qty: 6, unit: 415 },
              { name: "UniFi Video Camera, AI Theta", qty: 4, unit: 480 },
              { name: "8TB Surveillance-Grade HDD", qty: 2, oldQty: 4, unit: 535 },
            ],
          },
          {
            label: "M&E installation works",
            lines: [
              { name: "Cable Testing", note: "Fluke cable testing with report generation", qty: 13, unit: 80 },
              { name: "M&E camera mounting works", qty: 13, unit: 80 },
              { name: "PS — Engineer resources for CCTV deployment setup", qty: 1, unit: 4800 },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "access",
    title: "UniFi Access",
    icon: "🔑",
    brand: "Ubiquiti · UniFi Access",
    blurb:
      "Keyless, controlled entry throughout the home. Family and trusted guests come and go by card, phone tap or PIN across 6 doors (master + 4 bedrooms + main door); the main gate reads your number plate and opens automatically, with an intercom and doorbell at the gates. You can unlock remotely and see a full log of who entered, and when.",
    highlights: [
      "Keyless entry by card, phone or PIN",
      "Number-plate recognition opens the main gate",
      "Remote unlock + full entry logs",
    ],
    videos: ["xHy6-UeFnfY", "pz2HtmQN6ok", "Awr-zfQzojI"],
    subs: [
      {
        name: "Door Access Control (1 MBR + 4 BRs + main door)",
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "UniFi Access G3 Reader Pro", qty: 6, unit: 595 },
              { name: "Access Door Hub", qty: 6, unit: 350 },
              { name: "UniFi Rescue Key", qty: 6, unit: 75 },
            ],
          },
          {
            label: "M&E installation works",
            lines: [
              { name: "Cable Testing", note: "Fluke cable testing with report generation", qty: 6, unit: 80 },
              { name: "Door access installation with PSU, EM-Lock package", qty: 6, unit: 1500 },
              { name: "PS — Engineer resources for deployment & configuration", qty: 6, unit: 800, oldUnit: 950 },
            ],
          },
        ],
      },
      {
        name: "Main Gate — LPR, Intercom & Control",
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "UniFi Access G3 Gate Starter Kit", qty: 1, unit: 1199 },
              { name: "LPR Camera", qty: 1, unit: 899 },
              { name: "UniFi Access Intercom", qty: 1, unit: 639 },
              { name: "Exit button", note: "Request-to-exit, opens the gate from inside", qty: 1, unit: 68 },
              { name: "PSU for gate control", note: "Price to be confirmed", qty: 1, unit: 0, tbc: true },
              { name: "UniFi Rescue Key", qty: 1, unit: 75 },
            ],
          },
          {
            label: "M&E installation works",
            lines: [
              { name: "Cable Testing", note: "Fluke cable testing with report generation", qty: 2, unit: 80 },
              { name: "Door access installation with PSU, EM-Lock package", qty: 1, unit: 1800 },
              { name: "PS — Engineer resources for deployment & configuration", qty: 1, unit: 800, oldUnit: 950 },
            ],
          },
        ],
      },
      {
        name: "Rear Gate — Doorbell & Access",
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "UniFi Access G3 Doorbell", qty: 1, unit: 599 },
              { name: "Exit button", note: "Request-to-exit, opens the gate from inside", qty: 1, unit: 68 },
              { name: "Access Door Hub", qty: 1, unit: 350 },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "sensors",
    title: "UniFi Smart Sensors & Safety",
    icon: "🚨",
    brand: "Ubiquiti · UniFi SuperLink",
    blurb:
      "Early warning for the things that matter — fire, gas and water. Smoke & CO alarms cover every level, environmental sensors watch for leaks and damp around water heaters and sinks, and any trigger sends an instant alert to your phone while sounding the on-site siren — all tied into the same UniFi app as the rest of the home.",
    highlights: [
      "Smoke & CO early warning in every zone",
      "Leak & environmental monitoring",
      "Instant phone alerts + on-site siren",
    ],
    subs: [
      {
        blocks: [
          {
            label: "Equipment",
            lines: [
              { name: "Smoke & CO Alarm (USL-Smoke)", note: "Early-access — indicative SG price", qty: 6, unit: 129 },
              { name: "SuperLink Gateway (USL-Gateway)", note: "Hub for the wireless sensors", qty: 1, unit: 199 },
              { name: "Environmental Sensor", note: "Leak / temperature / humidity", qty: 3, unit: 79 },
              { name: "Motion Sensor", note: "Not required — owner\u2019s decision", qty: 2, unit: 79, omitted: true },
              { name: "Siren (PoE)", note: "Not required — owner\u2019s decision", qty: 1, unit: 169, omitted: true },
            ],
          },
          {
            label: "M&E installation works",
            lines: [
              { name: "PS — Engineer resources for sensor setup & integration", note: "Indicative — confirm quantities on site", qty: 1, unit: 800 },
            ],
          },
        ],
      },
    ],
  },
];

// ---- optional add-ons (NOT included in the grand total) ----
const optional: Line[] = [
  { name: "Fibre-optic backbone — supply & pull", note: "Single-mode run for the rack / remote node; route & length to confirm", qty: 1, unit: 0, tbc: true },
  { name: "UniFi 5G Backup", note: "Automatic 5G internet failover via PoE (indicative SG price; US$99)", qty: 1, unit: 149 },
  { name: "5G data SIM + activation", note: "Carrier plan, billed separately", qty: 1, unit: 0, tbc: true },
];
const optionalTotal = optional.reduce((s, l) => s + lineTotal(l), 0);

// ---- roll-ups ----
const systemsSubtotal = systems.reduce((s, sys) => s + systemTotal(sys), 0);
const subTotalExGst = systemsSubtotal + PROJECT_MGMT;
const gstAmount = subTotalExGst * GST;
const grandTotal = subTotalExGst + gstAmount;

export default function UniFiBomPage() {
  return (
    <DocChrome slug="unifi-bom">
      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">📄 Smart-Home Proposal</span>
          <h1>
            Your <span className="bom-accent">UniFi Smart-Home</span> Proposal
          </h1>
          <p className="sub">
            A single, professionally-managed platform for your home at 15 Jalan Merlimau — fast
            networking, AI video security, keyless access and life-safety sensors, all controlled from
            one app. This proposal walks through each system, what it does for you, and a clear,
            itemised investment.
          </p>
          <div className="meta">
            <span>📍 Novena, Singapore</span>
            <span>🏷️ Proposal dated 23 Jun 2026</span>

          </div>
        </div>
      </header>

      <main>
        <div className="wrap">
          {/* ---- Executive summary ---- */}
          <div className="intro">
            <p>
              Dear Shirley and David, thank you for the opportunity to propose the smart-home systems for
              <b> 15 Jalan Merlimau</b>. Our recommendation is built end-to-end on <b>Ubiquiti UniFi</b>
              {" "}— one ecosystem, one app, and one team to install and support it — so the network,
              cameras, door access and safety sensors all work together seamlessly.
            </p>
            <p>
              The proposal is organised into four systems below. Each opens with a short product video
              and the key benefits to you, followed by a fully itemised list of equipment and
              installation so you can see exactly where the investment goes. Optional add-ons (a
              fibre-optic backbone and automatic 5G internet backup) are listed separately at the end.
            </p>
            <div className="pillars">
              {systems.map((sys) => (
                <div className="pillar" key={sys.key}>
                  <div className="pi">{sys.icon}</div>
                  <div className="pt">{sys.title}</div>
                  <div className="pd">{sys.highlights[0]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ---- Per-system detail ---- */}
          {systems.map((sys) => {
            const equip = sysEquip(sys);
            const install = sysInstall(sys);
            const total = systemTotal(sys);
            return (
              <Fragment key={sys.key}>
                <div className="sec-head">
                  <h2>{sys.title}</h2>
                  <span className="ln" />
                  <span className="ct">{fmt(total)} ex-GST</span>
                </div>

                {sys.videos && sys.videos.length > 0 && (
                  <div className="videos">
                    {sys.videos.map((v) => (
                      <div className="video" key={v}>
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${v}`}
                          title={`${sys.title} — overview video`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="sys-head">
                  <span className="sys-ic">{sys.icon}</span>
                  <span className="t">{sys.title}</span>
                  <span className="brand">{sys.brand}</span>
                  <span className="sysSub">
                    Equipment {fmt(equip)} · Install {fmt(install)}
                  </span>
                </div>
                <p className="lead">{sys.blurb}</p>
                <div className="highlights">
                  {sys.highlights.map((h) => (
                    <span className="h" key={h}>{h}</span>
                  ))}
                </div>

                <div className="tbl-wrap">
                  <table className="bom">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th className="num">Qty</th>
                        <th className="num">Unit price</th>
                        <th className="num">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sys.subs.map((sub, si) => (
                        <Fragment key={si}>
                          {sub.name && (
                            <tr className="subgrp">
                              <td colSpan={4}>{sub.name}</td>
                            </tr>
                          )}
                          {sub.blocks.map((b, bi) => (
                            <Fragment key={bi}>
                              <tr className="grp">
                                <td colSpan={4}>{b.label}</td>
                              </tr>
                              {b.lines.map((l, li) => (
                                <tr key={li} className={l.omitted ? "omitted" : undefined}>
                                  <td>
                                    <span className="item-name">{l.name}</span>
                                    {l.omitted && <span className="tag-om">omitted</span>}
                                    {l.note && <span className="sub">{l.note}</span>}
                                  </td>
                                  <td className="num">{l.oldQty != null && <><s>{l.oldQty}</s>{" "}</>}{l.qty}</td>
                                  <td className="num">{l.tbc ? "TBC" : <>{l.oldUnit != null && <><s>{fmt(l.oldUnit)}</s>{" "}</>}{fmt(l.unit)}</>}</td>
                                  <td className="num">{l.tbc ? "TBC" : l.omitted ? "—" : fmt(l.qty * l.unit)}</td>
                                </tr>
                              ))}
                            </Fragment>
                          ))}
                          {sys.subs.length > 1 && (
                            <tr className="sub-row">
                              <td colSpan={3}>Sub-total — {sub.name}</td>
                              <td className="num">{fmt(subTotal(sub))}</td>
                            </tr>
                          )}
                        </Fragment>
                      ))}
                      <tr className="tot-row">
                        <td colSpan={3}>Sub-total — {sys.title} (ex-GST)</td>
                        <td className="num">{fmt(total)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            );
          })}

          {/* ---- Grand summary ---- */}
          <div className="sec-head">
            <h2>Cost summary</h2>
            <span className="ln" />
            <span className="ct">all systems</span>
          </div>
          <div className="tbl-wrap">
            <table className="bom summary">
              <thead>
                <tr>
                  <th>System</th>
                  <th className="num">Equipment</th>
                  <th className="num">Installation</th>
                  <th className="num">Sub-total (ex-GST)</th>
                </tr>
              </thead>
              <tbody>
                {systems.map((sys) => (
                  <tr key={sys.key}>
                    <td>{sys.title}</td>
                    <td className="num">{fmt(sysEquip(sys))}</td>
                    <td className="num">{fmt(sysInstall(sys))}</td>
                    <td className="num">{fmt(systemTotal(sys))}</td>
                  </tr>
                ))}
                <tr className="pm">
                  <td>Project Management Package</td>
                  <td className="num">—</td>
                  <td className="num">—</td>
                  <td className="num">{fmt(PROJECT_MGMT)}</td>
                </tr>
                <tr className="sub-row">
                  <td colSpan={3}>Sub-total (ex-GST)</td>
                  <td className="num">{fmt(subTotalExGst)}</td>
                </tr>
                <tr className="sub-row">
                  <td colSpan={3}>GST @ 9%</td>
                  <td className="num">{fmt(gstAmount)}</td>
                </tr>
                <tr className="tot-row">
                  <td colSpan={3}>Grand total (inc-GST)</td>
                  <td className="num">{fmt(grandTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ---- Payment terms ---- */}
          <div className="sec-head">
            <h2>Payment terms</h2>
            <span className="ln" />
            <span className="ct">three payments</span>
          </div>
          <div className="tbl-wrap">
            <table className="bom">
              <thead>
                <tr>
                  <th>Payment</th>
                  <th>Covers</th>
                  <th className="num">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>1st payment</b></td>
                  <td>Coordination and planning</td>
                  <td className="num">{fmt(30000)}</td>
                </tr>
                <tr>
                  <td><b>2nd payment</b></td>
                  <td>Purchase of equipment</td>
                  <td className="num">{fmt(40000)}</td>
                </tr>
                <tr>
                  <td><b>3rd payment</b></td>
                  <td>Remainder — on completion &amp; handover</td>
                  <td className="num">{fmt(grandTotal - 70000)}<span className="sub">based on the current grand total of {fmt(grandTotal)}</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="box info">
            ℹ️&nbsp;
            <span>
              <b>How to read this.</b> Each system&apos;s sub-total is ex-GST. The grand total adds
              the {fmt(PROJECT_MGMT)} project-management package and 9% GST on the whole. Equipment is
              the supplied UniFi hardware; installation (M&amp;E) covers cable testing, mounting and
              engineer/PS resources.
            </span>
          </div>
          <div className="box warn">
            ⚠️&nbsp;
            <span>
              <b>Excludes structured cabling works.</b> Core system pricing is from the
              23&nbsp;Jun&nbsp;2026 quote and is indicative — confirm current pricing, quantities and
              the final gateway/UDM&nbsp;SE arrangement before ordering. Gate devices (intercom,
              doorbell, exit buttons) are priced from the Ubiquiti Singapore store; the gate-control
              PSU is <b>TBC</b> and excluded. <b>Sensors</b> use early-access SuperLink pricing —
              indicative, with quantities to confirm on site.
            </span>
          </div>

          {/* ---- Optional add-ons ---- */}
          <div className="sec-head">
            <h2>Optional add-ons</h2>
            <span className="ln" />
            <span className="ct">not in grand total</span>
          </div>
          <p className="optional-note">
            Two upgrades worth considering — a <b>fibre-optic backbone</b> for future-proof,
            interference-free links between the rack and any remote node, and <b>automatic 5G internet
            backup</b> so the home stays online (cameras, access, alarms) if the main internet line
            drops. These are quoted separately and are <b>not</b> included in the grand total above.
          </p>
          <div className="tbl-wrap">
            <table className="bom">
              <thead>
                <tr>
                  <th>Item</th>
                  <th className="num">Qty</th>
                  <th className="num">Unit price</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {optional.map((l, li) => (
                  <tr key={li}>
                    <td>
                      <span className="item-name">{l.name}</span>
                      {l.note && <span className="sub">{l.note}</span>}
                    </td>
                    <td className="num">{l.qty}</td>
                    <td className="num">{l.tbc ? "TBC" : fmt(l.unit)}</td>
                    <td className="num">{l.tbc ? "TBC" : fmt(l.qty * l.unit)}</td>
                  </tr>
                ))}
                <tr className="opt-tot">
                  <td colSpan={3}>Optional sub-total (ex-GST, excluded from grand total)</td>
                  <td className="num">{fmt(optionalTotal)}+</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ---- Closing / next steps ---- */}
          <div className="cta">
            <h3>Ready to move forward?</h3>
            <p>
              Every system in this proposal runs on one UniFi platform, installed and supported by a
              single team — so it&apos;s simpler to live with and easier to grow. The{" "}
              {fmt(PROJECT_MGMT)} project-management package covers coordination, configuration and
              handover, with training so you&apos;re comfortable using everything from day one.
            </p>
            <div className="steps">
              <div className="step">
                <div className="n">STEP 1</div>
                <h4>Confirm scope</h4>
                <p>Walk through the systems, finalise quantities and the optional add-ons.</p>
              </div>
              <div className="step">
                <div className="n">STEP 2</div>
                <h4>Approve &amp; schedule</h4>
                <p>Sign off the proposal; we lock pricing, order hardware and plan the install.</p>
              </div>
              <div className="step">
                <div className="n">STEP 3</div>
                <h4>Install &amp; handover</h4>
                <p>Deploy, test (Fluke-certified cabling reports), then train and hand over.</p>
              </div>
            </div>
          </div>

          <a
            className="pdf-link"
            href={asset("/unifi/UniFi-proposal-2026-06-23.pdf")}
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Original proposal (PDF, 23 Jun 2026 — superseded by this page)
          </a>
        </div>
      </main>
    </DocChrome>
  );
}
