import Link from "next/link";
import DocChrome from "@/app/components/DocChrome";
import Reveal from "@/app/components/Reveal";
import { asset } from "@/app/lib/basePath";
import "./robotics.css";

export const metadata = {
  title: "The Robotic Home — Whole-House Automation Plan — 15 Jalan Merlimau",
  description:
    "A forward design for 15 Jalan Merlimau as a fully robot-ready home: a humanoid household robot, a per-floor robot-vacuum fleet, and a dedicated robot lift so machines move between basement, L1, L2 and attic autonomously.",
};

export default function RoboticsPage() {
  return (
    <DocChrome slug="robotics">
      <div className="doc-robotics">
        {/* ---------------- HERO ---------------- */}
        <header className="rb-hero">
          <div className="rb-grid" />
          <div className="wrap">
            <span className="rb-eyebrow">🤖 Future Systems · Concept Design</span>
            <h1>
              The Robotic Home <br />
              <span className="accent">designed to run itself.</span>
            </h1>
            <p className="lede">
              A whole-house plan for turning 15 Jalan Merlimau into a robot-ready
              home — a humanoid household assistant, a fleet of robot vacuums that
              keep every level clean, and the one piece that makes it all work: a
              dedicated robot lift so machines travel between the basement, both
              floors and the attic entirely on their own.
            </p>
            <div className="rb-stats">
              <div className="rb-stat">
                <b>4</b>
                <span>levels served, fully autonomous</span>
              </div>
              <div className="rb-stat">
                <b>1</b>
                <span>humanoid · multi-task assistant</span>
              </div>
              <div className="rb-stat">
                <b>4+</b>
                <span>robot vacuums, one per floor</span>
              </div>
              <div className="rb-stat">
                <b>0</b>
                <span>staircases the robots must climb</span>
              </div>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* ---------------- THE FLEET ---------------- */}
            <section className="rb-section">
              <div className="rb-shead">
                <span className="rb-kicker">The Fleet</span>
                <h2>The robots that will live here</h2>
                <p>
                  A small, deliberate roster — each machine has one job it does
                  well: a humanoid generalist, a per-floor cleaning fleet, and the
                  lift that ties them together so they move through the house on
                  their own.
                </p>
              </div>
              <div className="rb-fleet">
                <article className="rb-bot reveal">
                  <div className="media">
                    <img src={asset("/robotics/humanoid.svg")} alt="Humanoid household robot" loading="lazy" />
                  </div>
                  <span className="role">Generalist</span>
                  <h3>Humanoid Household Robot</h3>
                  <p>
                    A bipedal assistant for the tasks that need hands and judgement:
                    tidying, carrying laundry and groceries, loading the dishwasher,
                    fetching items, and supervising the rest of the fleet.
                  </p>
                  <ul>
                    <li>Manipulation: two arms, dexterous grippers</li>
                    <li>Can climb stairs, but uses the lift by default</li>
                    <li>Voice + app tasking; self-returns to dock to charge</li>
                  </ul>
                  <span className="ref">e.g. Tesla Optimus · Unitree G1 · Figure 02</span>
                </article>

                <article className="rb-bot reveal">
                  <div className="media">
                    <img src={asset("/robotics/vacuum.svg")} alt="Robot vacuum on its auto-empty dock" loading="lazy" />
                  </div>
                  <span className="role">Specialist · per floor</span>
                  <h3>Robot Vacuum Fleet</h3>
                  <p>
                    One self-emptying vacuum-mop assigned to each level so no robot
                    ever needs to cross a staircase to do its rounds. Auto-empty
                    docks mean weeks between human intervention.
                  </p>
                  <ul>
                    <li>LiDAR mapping, per-room schedules</li>
                    <li>Auto-empty + self-wash mop base on each floor</li>
                    <li>Obstacle avoidance for cables, shoes, pets</li>
                  </ul>
                  <span className="ref">e.g. Roborock · Dreame · Ecovacs Deebot</span>
                </article>

                <article className="rb-bot reveal">
                  <div className="media">
                    <img src={asset("/robotics/lift.svg")} alt="Robot-callable smart glass home lift" loading="lazy" />
                  </div>
                  <span className="role">Infrastructure</span>
                  <h3>Smart Robot Lift</h3>
                  <p>
                    The keystone of the whole plan. A compact smart lift the robots
                    call themselves, so any machine can move basement → L1 → L2 →
                    attic without a human carrying it up the stairs.
                  </p>
                  <ul>
                    <li>API/BLE call from the robot, no buttons</li>
                    <li>Auto-levelling floor, flush thresholds</li>
                    <li>Shared by the humanoid and the vacuum fleet</li>
                  </ul>
                  <span className="ref">Home lift / dumbwaiter with robot-call API</span>
                </article>
              </div>
            </section>

            {/* ---------------- FLOOR-TO-FLOOR ---------------- */}
            <section className="rb-section">
              <div className="rb-shead">
                <span className="rb-kicker">The Core Problem</span>
                <h2>Getting robots from floor to floor — on their own</h2>
                <p>
                  A multi-level home is the single hardest thing for household
                  robots. Vacuums physically cannot cross stairs; even a humanoid
                  that <em>can</em> climb shouldn&apos;t do it whilst carrying a full
                  laundry basket. The answer is to give the robots their own
                  vertical transport.
                </p>
              </div>

              <div className="rb-feature">
                <div className="left">
                  <span className="rb-kicker">The Solution</span>
                  <h3>A robot-callable lift as shared infrastructure</h3>
                  <p>
                    Install one compact home lift (or a robot-sized shuttle /
                    dumbwaiter for the vacuums) connecting all four levels. The
                    robots don&apos;t press buttons — they <b>call the car over the
                    network</b>, the doors open, they roll on, the car levels flush
                    with the next floor, and they roll off.
                  </p>
                  <p>
                    The humanoid keeps stair-climbing as a fallback, but the lift is
                    the default path for every machine. That means a vacuum on L2 can
                    finish, ride down, and the same dock logic repeats per floor — no
                    person is ever in the loop.
                  </p>
                  <ul style={{ margin: "4px 0 0", paddingLeft: "18px" }}>
                    <li style={{ fontSize: "13px", color: "var(--r-muted)", margin: "5px 0" }}>
                      <b style={{ color: "var(--r-ink)" }}>Call interface:</b> REST/BLE
                      API or Matter bridge the robots can trigger
                    </li>
                    <li style={{ fontSize: "13px", color: "var(--r-muted)", margin: "5px 0" }}>
                      <b style={{ color: "var(--r-ink)" }}>Level accuracy:</b> ±5 mm flush
                      stop + low threshold ramps so wheels roll across
                    </li>
                    <li style={{ fontSize: "13px", color: "var(--r-muted)", margin: "5px 0" }}>
                      <b style={{ color: "var(--r-ink)" }}>Doors:</b> auto power doors
                      tied into UniFi Access, opened on robot identity
                    </li>
                  </ul>
                </div>
                <div className="right">
                  <div className="rb-stack">
                    <div className="rb-level attic">
                      <div className="lv">
                        ATTIC<small>L3</small>
                      </div>
                      <div className="txt">
                        <b>Attic</b>
                        <span>Storage / utility · window robot dock</span>
                      </div>
                    </div>
                    <div className="rb-shaft" />
                    <div className="rb-level">
                      <div className="lv">
                        L2<small>UP</small>
                      </div>
                      <div className="txt">
                        <b>Level 2 — Bedrooms</b>
                        <span>Vacuum dock · humanoid night dock</span>
                      </div>
                    </div>
                    <div className="rb-shaft" />
                    <div className="rb-level">
                      <div className="lv">
                        L1<small>HUB</small>
                      </div>
                      <div className="txt">
                        <b>Level 1 — Living / Kitchen</b>
                        <span>Main charging hub · lift landing</span>
                      </div>
                    </div>
                    <div className="rb-shaft" />
                    <div className="rb-level base">
                      <div className="lv">
                        B1<small>DN</small>
                      </div>
                      <div className="txt">
                        <b>Basement</b>
                        <span>Laundry · delivery bot · pool access</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "12px", color: "var(--r-muted)", margin: "14px 0 0", textAlign: "center" }}>
                    One shaft · four stops · every robot rides it on demand
                  </p>
                </div>
              </div>
            </section>

            {/* ---------------- INFRASTRUCTURE ---------------- */}
            <section className="rb-section">
              <div className="rb-shead">
                <span className="rb-kicker">What the House Needs</span>
                <h2>The infrastructure behind the robots</h2>
                <p>
                  Autonomy only works if the building is built for it. Five systems
                  have to be designed in — most of them extend hardware the project
                  already plans.
                </p>
              </div>
              <div className="rb-cards">
                <div className="rb-card reveal">
                  <div className="h">
                    <span className="ico">🔋</span>
                    <h4>Charging &amp; docks on every floor</h4>
                  </div>
                  <p>Robots must never strand themselves. Each level gets its own power provision so no machine has to ride the lift just to recharge.</p>
                  <ul>
                    <li>Vacuum auto-empty dock per floor on a dedicated socket</li>
                    <li>Humanoid charging bay (L2 night dock + L1 day dock)</li>
                    <li>Recessed floor outlets near docks — planned with the electrical layout</li>
                  </ul>
                </div>
                <div className="rb-card cyan reveal">
                  <div className="h">
                    <span className="ico">📡</span>
                    <h4>Seamless network coverage</h4>
                  </div>
                  <p>Robots roam across floors and must never drop off Wi-Fi. The existing UniFi network is the backbone.</p>
                  <ul>
                    <li>Wi-Fi 6/7 APs per floor, single roaming SSID</li>
                    <li>Dedicated robotics VLAN, isolated from guests</li>
                    <li>Lift shaft + basement coverage explicitly checked</li>
                  </ul>
                </div>
                <div className="rb-card reveal">
                  <div className="h">
                    <span className="ico">🎯</span>
                    <h4>Indoor positioning (UWB)</h4>
                  </div>
                  <p>For the humanoid and delivery bot to navigate reliably, add precise indoor positioning beyond on-board LiDAR.</p>
                  <ul>
                    <li>UWB anchors per floor for ±10 cm location</li>
                    <li>Shared home map; the lift is a known waypoint</li>
                    <li>Fallback to on-board SLAM if anchors drop</li>
                  </ul>
                </div>
                <div className="rb-card cyan reveal">
                  <div className="h">
                    <span className="ico">🚪</span>
                    <h4>Doors &amp; gates robots can open</h4>
                  </div>
                  <p>Robots need to pass through openings without hands on a handle — this leans directly on the motorised-doors plan.</p>
                  <ul>
                    <li>Motorised doors triggered on robot identity via UniFi Access</li>
                    <li>Lift doors + key internal doors automated</li>
                    <li>Thresholds kept low / ramped for wheels</li>
                  </ul>
                </div>
                <div className="rb-card reveal">
                  <div className="h">
                    <span className="ico">🧠</span>
                    <h4>One home brain &amp; scheduler</h4>
                  </div>
                  <p>A central coordinator sequences the fleet — who cleans when, who has lift priority, who docks where.</p>
                  <ul>
                    <li>Home Assistant / Matter hub as orchestrator</li>
                    <li>Lift-priority &amp; collision rules between robots</li>
                    <li>Scenes: &ldquo;Away clean&rdquo;, &ldquo;Night reset&rdquo;, &ldquo;Parcel arrived&rdquo;</li>
                  </ul>
                </div>
                <div className="rb-card cyan reveal">
                  <div className="h">
                    <span className="ico">🛡️</span>
                    <h4>Safety &amp; fail-safes</h4>
                  </div>
                  <p>Autonomous machines around people and stairs need hard guarantees.</p>
                  <ul>
                    <li>Lift refuses to move with doors/sensors faulted</li>
                    <li>Stair-edge no-go zones for every wheeled robot</li>
                    <li>Manual override + emergency stop on the lift</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------------- PER-FLOOR PLAN ---------------- */}
            <section className="rb-section">
              <div className="rb-shead">
                <span className="rb-kicker">Per-Floor Plan</span>
                <h2>How each level is set up</h2>
                <p>Every floor is self-sufficient for cleaning and charging, with the lift landing as the shared connector.</p>
              </div>
              <div className="rb-floors">
                <div className="rb-floor reveal">
                  <div className="name">
                    Basement
                    <span>Service level</span>
                  </div>
                  <div className="body">
                    Laundry handling, the indoor delivery bot&apos;s home base, and pool-equipment access. The humanoid carries laundry here via the lift.
                    <div>
                      <span className="rb-chip">Vacuum + dock</span>
                      <span className="rb-chip">Delivery bot base</span>
                      <span className="rb-chip">Lift landing</span>
                    </div>
                  </div>
                </div>
                <div className="rb-floor reveal">
                  <div className="name">
                    Level 1
                    <span>Living · Kitchen · main hub</span>
                  </div>
                  <div className="body">
                    The robotics hub: humanoid day dock, kitchen tasks, and the gate/parcel hand-off. Highest traffic, so the lift&apos;s primary landing.
                    <div>
                      <span className="rb-chip">Vacuum + dock</span>
                      <span className="rb-chip">Humanoid day dock</span>
                      <span className="rb-chip">Parcel hand-off</span>
                      <span className="rb-chip">Lift landing</span>
                    </div>
                  </div>
                </div>
                <div className="rb-floor reveal">
                  <div className="name">
                    Level 2
                    <span>Bedrooms</span>
                  </div>
                  <div className="body">
                    Quiet zone with its own vacuum and the humanoid&apos;s night charging bay. Cleaning scheduled around occupancy.
                    <div>
                      <span className="rb-chip">Vacuum + dock</span>
                      <span className="rb-chip">Humanoid night dock</span>
                      <span className="rb-chip">Lift landing</span>
                    </div>
                  </div>
                </div>
                <div className="rb-floor reveal">
                  <div className="name">
                    Attic
                    <span>Storage / utility</span>
                  </div>
                  <div className="body">
                    Lightest robot duty — periodic vacuum pass and the window-robot dock. Reached by lift so it&apos;s never neglected.
                    <div>
                      <span className="rb-chip">Vacuum (scheduled)</span>
                      <span className="rb-chip">Window robot dock</span>
                      <span className="rb-chip">Lift landing</span>
                    </div>
                  </div>
                </div>
                <div className="rb-floor reveal">
                  <div className="name">
                    Pool &amp; Garden
                    <span>Outdoor</span>
                  </div>
                  <div className="body">
                    Self-contained outdoor robots on their own schedules, coordinated by the same home brain.
                    <div>
                      <span className="rb-chip">Pool cleaner</span>
                      <span className="rb-chip">Robot mower</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------------- ROADMAP ---------------- */}
            <section className="rb-section">
              <div className="rb-shead">
                <span className="rb-kicker">Phased Roadmap</span>
                <h2>How to get there — without waiting for the future</h2>
                <p>Most of this is buildable today. The plan front-loads the building infrastructure so adding robots later is plug-and-play.</p>
              </div>
              <div className="rb-road">
                <div className="rb-phase reveal">
                  <div className="num">1</div>
                  <span className="when">Now · build phase</span>
                  <h4>Make the building robot-ready</h4>
                  <ul>
                    <li>Reserve the lift shaft; spec robot-call API</li>
                    <li>Per-floor power for docks (with electrical plan)</li>
                    <li>UniFi APs + robotics VLAN per floor</li>
                    <li>Low/ramped thresholds at key doorways</li>
                  </ul>
                </div>
                <div className="rb-phase reveal">
                  <div className="num">2</div>
                  <span className="when">Phase 2</span>
                  <h4>Deploy the easy wins</h4>
                  <ul>
                    <li>One robot vacuum + auto-empty dock per floor</li>
                    <li>Pool cleaner &amp; robot mower outdoors</li>
                    <li>Home Assistant / Matter hub as orchestrator</li>
                    <li>First cleaning scenes &amp; schedules</li>
                  </ul>
                </div>
                <div className="rb-phase reveal">
                  <div className="num">3</div>
                  <span className="when">Phase 3</span>
                  <h4>Connect the floors</h4>
                  <ul>
                    <li>Commission the robot-callable lift</li>
                    <li>Integrate lift + doors with UniFi Access</li>
                    <li>UWB positioning anchors per floor</li>
                    <li>Delivery bot from gate locker to rooms</li>
                  </ul>
                </div>
                <div className="rb-phase reveal">
                  <div className="num">4</div>
                  <span className="when">Phase 4 · future</span>
                  <h4>Add the humanoid</h4>
                  <ul>
                    <li>Introduce a humanoid household robot</li>
                    <li>Day + night charging docks (L1/L2)</li>
                    <li>Lift as default vertical path</li>
                    <li>Full-fleet coordination &amp; supervision</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------------- INTEGRATION CALLOUT ---------------- */}
            <section className="rb-section">
              <div className="rb-callout reveal">
                <h3>This plan plugs into the systems already on site</h3>
                <p>
                  The robotic home isn&apos;t a separate project — it reuses the
                  network, access control, doors and parcel systems already designed
                  for 15 Jalan Merlimau. Building the infrastructure now means the
                  robots arrive later as simple add-ons.
                </p>
                <div className="rb-links">
                  <Link href="/unifi-bom">→ UniFi Network · CCTV · Access</Link>
                  <Link href="/motorised-doors">→ Motorised Doors &amp; Gates</Link>
                  <Link href="/parcel-final">→ Parcel Delivery System</Link>
                  <Link href="/smart-home-plan">→ Smart-Home Device &amp; Scope Plan</Link>
                  <Link href="/electrical">→ Electrical SLD</Link>
                </div>
              </div>

              <p className="rb-note">
                Concept &amp; planning document — a forward-looking design for the
                home&apos;s robotics, not a procurement spec. Product names are cited
                as current market examples only; final hardware, the lift type
                (passenger lift vs. robot shuttle / dumbwaiter) and robot-call
                interfaces are to be confirmed against the architectural drawings and
                available products at time of build.
              </p>
            </section>
          </div>
        </main>

        <Reveal />
      </div>
    </DocChrome>
  );
}
