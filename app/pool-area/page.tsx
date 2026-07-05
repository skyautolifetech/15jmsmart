import { Fragment } from "react";
import Image from "next/image";
import DocChrome from "@/app/components/DocChrome";
import PoolPhotos from "./PoolPhotos";
import { asset } from "@/app/lib/basePath";
import "./pool.css";

const photos = [
  { src: "/pool/pool-deck.webp", w: 1600, h: 2133, caption: "Pool & deck under construction — empty shell, timber decking and textured feature-wall cladding." },
  { src: "/pool/deck-tiling.webp", w: 1600, h: 2133, caption: "Tiling the pool-deck feature wall; floor service points and mosaic tile visible." },
  { src: "/pool/pump-pit.webp", w: 1600, h: 2133, caption: "Pump pit below the deck — filter, pump, pipework and the pool plant control panel." },
  { src: "/pool/control-panel.webp", w: 1600, h: 2133, caption: "Pool plant control panel — MCBs/RCBO, Schneider contactors, relays, 24 V PSU and terminal blocks." },
  { src: "/pool/control-panel-open.webp", w: 1600, h: 2133, caption: "Control panel with trunking lifted — motor-run capacitors and contactor wiring on the lower tier." },
];

export const metadata = {
  title: "Outdoor Pool Area Plan — 15 Jalan Merlimau",
};

/* ---- zone map ---- */
const zones = [
  { icon: "💡", name: "Lighting", note: "Underwater + landscape + deck lights, smart-controlled scenes." },
  { icon: "🔌", name: "Electrical DB", note: "Dedicated weatherproof poolside sub-DB, all RCD-protected." },
  { icon: "🔊", name: "Speakers", note: "Outdoor zone with IP-rated speakers + matrix amp." },
  { icon: "🔥", name: "BBQ Pit", note: "Built-in grill, counter power, task & hood lighting." },
  { icon: "🛁", name: "Jacuzzi", note: "Pump, heater, blower & jets on bonded, RCD'd supply." },
];

/* ---- subsystem summary ---- */
type Row = {
  item: string;
  load: string;
  protection: string;
  owner: string;
  status: string;
};
type Group = { group: string; rows: Row[] };

const plan: Group[] = [
  {
    group: "Lighting",
    rows: [
      { item: "Underwater pool lights (IP68, 12 V SELV)", load: "~6 × 18 W", protection: "Transformer + 30 mA RCD", owner: "Pool contractor + electrician", status: "planned" },
      { item: "Landscape / deck / step lights", load: "~1.5 kW", protection: "30 mA RCD, IP65", owner: "Electrician", status: "planned" },
      { item: "BBQ & feature accent lighting", load: "~0.4 kW", protection: "30 mA RCD", owner: "Electrician", status: "planned" },
    ],
  },
  {
    group: "Electrical DB",
    rows: [
      { item: "Poolside sub-DB (weatherproof, IP65)", load: "Feeds all zones", protection: "Main RCD + per-circuit MCB/RCBO", owner: "Electrician", status: "planned" },
      { item: "Equipotential bonding (pool, jacuzzi, metalwork)", load: "—", protection: "Earth bonding to SS 638", owner: "Electrician", status: "tbc" },
    ],
  },
  {
    group: "Speakers",
    rows: [
      { item: "Outdoor speakers (IP-rated, 4–6 nos)", load: "~0.3 kW (amp)", protection: "From poolside DB, 30 mA RCD", owner: "AV installer", status: "tbc" },
      { item: "Matrix amplifier / streamer (indoor rack)", load: "incl. above", protection: "On AV circuit", owner: "AV installer", status: "tbc" },
    ],
  },
  {
    group: "BBQ Pit",
    rows: [
      { item: "Counter power outlets (weatherproof, IP66)", load: "~3.0 kW", protection: "Dedicated 20 A + 30 mA RCD", owner: "Electrician", status: "planned" },
      { item: "Gas grill + bottle / supply", load: "gas", protection: "Licensed gas works", owner: "Gas / kitchen vendor", status: "tbc" },
    ],
  },
  {
    group: "Jacuzzi",
    rows: [
      { item: "Pump + heater + blower", load: "~3–6 kW", protection: "Dedicated radial, 30 mA RCD", owner: "Jacuzzi vendor + electrician", status: "tbc" },
      { item: "Control panel + jet pumps", load: "incl. above", protection: "Bonded + RCD", owner: "Jacuzzi vendor", status: "tbc" },
    ],
  },
];

const statusLabel: Record<string, string> = { confirmed: "Confirmed", planned: "Planned", tbc: "TBC", vendor: "With vendor" };

export default function PoolAreaPage() {
  return (
    <DocChrome slug="pool-area">
      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">🏊 Outdoor · Pool area</span>
          <h1>
            Outdoor Pool Area <span className="pool-accent">Plan</span>
          </h1>
          <p className="sub">
            The services plan for the outdoor pool deck at 15 Jalan Merlimau — lighting, a dedicated
            weatherproof electrical DB, outdoor speakers, the BBQ pit and the jacuzzi. Every wet-zone
            circuit is RCD-protected and bonded; each subsystem has an owner lined up to confirm and
            install.
          </p>
          <div className="meta">
            <span>📍 Novena, Singapore</span>
            <span>⚡ Wet zones: 30 mA RCD on every circuit</span>
            <span>🌧️ Outdoor enclosures: IP65 / IP66</span>
            <span>🔗 Equipotential bonding to SS 638</span>
          </div>
        </div>
      </header>

      <main>
        <div className="wrap">
          {/* ---- Zones ---- */}
          <div className="sec-head">
            <h2>What's in the pool area</h2>
            <span className="ln" />
            <span className="ct">five subsystems</span>
          </div>
          <p className="lead">
            The pool deck carries five services. They share one dedicated poolside electrical DB so
            power, protection and isolation for the wet zone are managed in one weatherproof enclosure
            rather than run back to the house board.
          </p>
          <div className="zones">
            {zones.map((z) => (
              <div className="zone" key={z.name}>
                <div className="zi">{z.icon}</div>
                <h4>{z.name}</h4>
                <p>{z.note}</p>
              </div>
            ))}
          </div>

          {/* ---- Summary table ---- */}
          <div className="sec-head">
            <h2>Scope, load &amp; ownership</h2>
            <span className="ln" />
            <span className="ct">who installs what</span>
          </div>
          <p className="lead">
            Each subsystem with its indicative load, the electrical protection it needs, and the party
            responsible. Loads are preliminary and firm up once each vendor confirms equipment on site.
          </p>
          <div className="tbl-wrap">
            <table className="pool">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Indicative load</th>
                  <th>Protection</th>
                  <th>Owner</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {plan.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="grp"><td colSpan={5}>{g.group}</td></tr>
                    {g.rows.map((r, i) => (
                      <tr key={g.group + i}>
                        <td>{r.item}</td>
                        <td>{r.load}</td>
                        <td>{r.protection}</td>
                        <td>{r.owner}</td>
                        <td><span className={`st st-${r.status}`}>{statusLabel[r.status]}</span></td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="box req">
            🔒&nbsp;
            <span>
              <b>Safety baseline — non-negotiable for a pool / wet zone.</b> Every circuit serving the
              pool deck is <b>RCD-protected at 30 mA</b>; underwater lighting runs at <b>12 V SELV</b>
              {" "}via a safety isolating transformer; all metalwork (pool shell rebar, ladder,
              jacuzzi, BBQ frame, speaker brackets, DB enclosure) is tied into an <b>equipotential
              bonding</b> ring to SS 638. Outdoor enclosures and accessories are <b>IP65 / IP66</b>.
            </span>
          </div>

          {/* ---- Electrical DB ---- */}
          <div className="sec-head">
            <h2>🔌 Electrical DB — poolside sub-board</h2>
            <span className="ln" />
            <span className="ct">the hub</span>
          </div>
          <p className="lead">
            A dedicated weatherproof distribution board mounted in a sheltered spot near the pool feeds
            every pool-area circuit. Keeping the wet-zone supply on its own sub-DB means one isolation
            point, one bonding reference, and per-circuit RCBOs so a fault on (say) the jacuzzi never
            trips the lights or the house.
          </p>
          <div className="spec-cards">
            <div className="spec-card"><div className="l">Enclosure</div><div className="v">IP65 <small>poly / metal</small></div></div>
            <div className="spec-card"><div className="l">Main protection</div><div className="v">30 <small>mA RCD</small></div></div>
            <div className="spec-card"><div className="l">Per circuit</div><div className="v">RCBO <small>type A</small></div></div>
            <div className="spec-card"><div className="l">Bonding</div><div className="v">SS 638 <small>EQ ring</small></div></div>
          </div>
          <div className="box info">
            ℹ️&nbsp;
            <span>
              <b>Circuit split (indicative):</b> underwater lights (via transformer), landscape/deck
              lights, BBQ counter sockets, jacuzzi pump/heater, AV/speaker supply, and a spare. Each on
              its own RCBO so faults isolate cleanly. Confirm the spare-way count and the house feeder
              size with the electrician once total load is fixed.
            </span>
          </div>

          {/* ---- Lighting ---- */}
          <div className="sec-head">
            <h2>💡 Lighting</h2>
            <span className="ln" />
            <span className="ct">pool · deck · feature</span>
          </div>
          <p className="lead">
            Layered — submerged pool lights, <b>RGB colour-changing LED strips at the ceiling</b> of the
            covered deck, landscape/deck path &amp; step lighting, and accent lighting around the BBQ and
            feature walls — all on smart control for scenes (swim, dinner, party, late-night).
          </p>
          <div className="feat">
            <div className="f">
              <h4>🌊 Underwater pool lights</h4>
              <p>Recessed IP68 LED fittings in the pool wall, run at low voltage for safety.</p>
              <ul>
                <li><b>12 V SELV</b> via safety isolating transformer (no mains in the water zone)</li>
                <li>RGBW / warm-white, dimmable &amp; scene-controllable</li>
                <li>Transformer in the poolside DB area, on a <b>30 mA RCD</b></li>
              </ul>
            </div>
            <div className="f">
              <h4>🌈 RGB LED ceiling strips</h4>
              <p><b>Colour-changing RGB LED strips installed at the ceiling</b> of the covered pool deck for ambient wash and party scenes.</p>
              <ul>
                <li>Concealed in a ceiling cove / shadow-gap for an even, glare-free wash</li>
                <li><b>Full RGB colour-changing</b> + tunable white, dimmable per scene</li>
                <li>Low-voltage drivers on a <b>30 mA RCD</b>; IP-rated strip for the outdoor ceiling</li>
                <li>On the same scene controller as the rest of the deck</li>
              </ul>
            </div>
            <div className="f">
              <h4>🪴 Landscape, deck &amp; step lights</h4>
              <p>Path, step, planter and wall-wash fittings to light the deck safely after dark.</p>
              <ul>
                <li>IP65 outdoor-rated fittings &amp; junctions</li>
                <li>Step / coping lights for trip-safety at the pool edge</li>
                <li>Grouped zones for swim / dining / ambient scenes</li>
              </ul>
            </div>
            <div className="f">
              <h4>🔥 BBQ &amp; feature accent</h4>
              <p>Task light over the grill/counter plus accent on feature walls and water features.</p>
              <ul>
                <li>Warm task lighting at the BBQ counter</li>
                <li>Accent / wall-wash on feature surfaces</li>
                <li>On the same scene controller as the deck</li>
              </ul>
            </div>
            <div className="f">
              <h4>🎛️ Smart control</h4>
              <p>Scene control tied into the house smart-lighting system (Yeelight Pro).</p>
              <ul>
                <li>Scenes: <b>Swim · Dinner · Party · Night</b></li>
                <li>App / keypad / schedule &amp; sunset triggers</li>
                <li>Dimmable; underwater colour on its own group</li>
              </ul>
            </div>
          </div>

          {/* ---- Speakers ---- */}
          <div className="sec-head">
            <h2>🔊 Speakers</h2>
            <span className="ln" />
            <span className="ct">outdoor AV zone</span>
          </div>
          <p className="lead">
            An outdoor audio zone covering the pool deck and BBQ area — weatherproof speakers fed from a
            matrix amplifier / streamer in the indoor AV rack, so the pool is one selectable zone
            alongside the rest of the house.
          </p>
          <div className="feat">
            <div className="f">
              <h4>🔈 Speakers</h4>
              <ul>
                <li>4–6 nos <b>IP-rated</b> outdoor speakers, <b>wall-mounted</b></li>
                <li><b>Mounted low — not too high</b> — and angled down into the deck so sound stays on our side and we <b>don&apos;t disturb the neighbours</b></li>
                <li>Even coverage across deck + BBQ, kept off the boundary line</li>
                <li>Optional buried subwoofer for the party scene</li>
              </ul>
            </div>
            <div className="f">
              <h4>🎚️ Amp &amp; control</h4>
              <ul>
                <li>Matrix amp / streamer in the indoor rack — pool = one zone</li>
                <li>Speaker cable run in conduit back to the rack (no mains outdoors for the speakers)</li>
                <li>App + keypad volume / source; integrates with lighting scenes</li>
              </ul>
            </div>
          </div>
          <div className="box info">
            ℹ️&nbsp;
            <span>
              Run <b>speaker cable</b> (not mains) out to the deck in conduit; the amplifier lives
              indoors on the AV circuit. Only the amp draws mains — budget it on the AV supply, not the
              poolside DB, unless the installer prefers a local outdoor amp (then it sits on a 30 mA RCD
              way in the poolside DB).
            </span>
          </div>

          {/* ---- BBQ Pit ---- */}
          <div className="sec-head">
            <h2>🔥 BBQ Pit</h2>
            <span className="ln" />
            <span className="ct">counter · power · gas</span>
          </div>
          <p className="lead">
            A built-in BBQ counter with a grill, weatherproof power for appliances, task lighting and —
            if gas — licensed gas works. Electrical and gas are separate trades that must coordinate on
            the counter build.
          </p>
          <div className="feat">
            <div className="f">
              <h4>⚡ Power &amp; lighting</h4>
              <ul>
                <li><b>IP66</b> weatherproof socket outlets at the counter</li>
                <li>Dedicated 20 A radial on a <b>30 mA RCD</b> for counter appliances</li>
                <li>Task light over the grill + accent on the counter</li>
              </ul>
            </div>
            <div className="f">
              <h4>🍖 Grill &amp; gas</h4>
              <ul>
                <li>Built-in grill — gas (bottle/piped) or electric, owner&apos;s choice</li>
                <li>Gas: <b>licensed gas works</b>, ventilated bottle housing, hood/extract if enclosed</li>
                <li>Heat clearances from speakers, cabinetry &amp; planting</li>
              </ul>
            </div>
          </div>
          <div className="box warn">
            ⚠️&nbsp;
            <span>
              Keep the <b>BBQ grill / gas decision</b> early — it drives the counter build, ventilation,
              and clearances to speakers and lighting. Any gas work must be by a <b>licensed gas service
              worker</b>; do not run gas and the electrical first-fix without coordinating the counter
              dimensions.
            </span>
          </div>

          {/* ---- Jacuzzi ---- */}
          <div className="sec-head">
            <h2>🛁 Jacuzzi</h2>
            <span className="ln" />
            <span className="ct">pump · heater · bonding</span>
          </div>
          <p className="lead">
            The jacuzzi carries the heaviest and most safety-critical load on the deck — pump, heater
            and air blower. It needs a dedicated supply, 30 mA RCD protection and to be tied into the
            equipotential bonding with the pool.
          </p>

          {/* candidate models */}
          <h3 style={{ fontSize: 16, margin: "10px 0 12px" }}>Candidate models</h3>
          <div className="models">
            <div className="model">
              <a className="model-img" href={asset("/pool/jacuzzi-lucien.webp")} target="_blank" rel="noopener noreferrer">
                <Image src={asset("/pool/jacuzzi-lucien.webp")} alt="Luxury Lucien Outdoor Jacuzzi Whirlpool Hot Tub (Inovo)" width={1200} height={1112} sizes="(max-width: 720px) 100vw, 50vw" />
              </a>
              <div className="model-body">
                <span className="model-brand">INOVO · German design</span>
                <h4>Luxury Lucien Outdoor Jacuzzi Whirlpool Hot Tub</h4>
                <div className="chips">
                  <span className="chip">👥 4 persons</span>
                  <span className="chip">📏 200 × 155 cm</span>
                  <span className="chip">🪑 Seats + lounger</span>
                </div>
                <p className="model-note">
                  Free-standing 4-seat hot tub with a lounger seat and full hydrotherapy jets. As a
                  plug-and-sit unit it still needs a <b>dedicated, RCD-protected, bonded</b> supply and a
                  local weatherproof isolator — confirm its exact electrical rating against the circuit
                  sizing below.
                </p>
              </div>
            </div>

            <div className="model">
              <a className="model-img" href={asset("/pool/swimx.webp")} target="_blank" rel="noopener noreferrer">
                <Image src={asset("/pool/swimx.webp")} alt="iGarden Swim Jet X swim spa" width={1400} height={754} sizes="(max-width: 720px) 100vw, 50vw" />
              </a>
              <div className="model-body">
                <span className="model-brand">iGarden</span>
                <h4>iGarden Swim Jet X</h4>
                <div className="chips">
                  <span className="chip">🏊 Counter-current swim jet</span>
                  <span className="chip st st-tbc">Specs TBC</span>
                </div>
                <p className="model-note">
                  Swim-jet spa option — a counter-current jet lets you swim in place plus hydrotherapy
                  seating, so it doubles as exercise pool and jacuzzi. The swim-jet pump is a
                  <b> larger, often higher-power load</b> than a standard jacuzzi, so its rating drives the
                  circuit and isolator sizing. Dimensions, person count, price and electrical rating
                  <b> to confirm</b> with the supplier; send me the spec sheet / photo and I&apos;ll fill
                  this in and size the supply.
                </p>
              </div>
            </div>
          </div>

          <div className="spec-cards" style={{ marginTop: 18 }}>
            <div className="spec-card"><div className="l">Supply</div><div className="v">dedicated <small>radial</small></div></div>
            <div className="spec-card"><div className="l">Load</div><div className="v">3–6 <small>kW typ.</small></div></div>
            <div className="spec-card"><div className="l">Protection</div><div className="v">30 <small>mA RCD</small></div></div>
            <div className="spec-card"><div className="l">Bonding</div><div className="v">EQ <small>ring</small></div></div>
          </div>
          <div className="feat">
            <div className="f">
              <h4>🔧 What the vendor confirms</h4>
              <ul>
                <li>Exact electrical rating (single vs three phase) &amp; isolator location</li>
                <li>Plumbing / drainage, fill &amp; overflow</li>
                <li>Control panel position and reach to a weatherproof isolator</li>
              </ul>
            </div>
            <div className="f">
              <h4>⚡ What the electrician provides</h4>
              <ul>
                <li>Dedicated cable from the poolside DB on a <b>30 mA RCD</b></li>
                <li>Local weatherproof isolator within reach of the unit</li>
                <li>Bonding conductor to the EQ ring (with pool &amp; metalwork)</li>
              </ul>
            </div>
          </div>
          <div className="box req">
            🔒&nbsp;
            <span>
              <b>Bonding &amp; RCD are mandatory.</b> The jacuzzi, its pipework and all reachable
              metalwork must be on the <b>equipotential bonding</b> ring and the supply on a <b>30 mA
              RCD</b>. Provide a <b>local isolator</b> so the unit can be killed for servicing without
              going back to the DB. Confirm the load with the vendor before sizing the cable and RCBO.
            </span>
          </div>

          {/* ---- Site photos ---- */}
          <div className="sec-head">
            <h2>📸 Site photos</h2>
            <span className="ln" />
            <span className="ct">pool deck &amp; plant</span>
          </div>
          <p className="lead">
            Progress photos from the pool area — the deck and feature-wall build, the pump pit under
            the deck, and the existing pool plant control panel. The panel and pump pit are what the
            poolside DB, jacuzzi and bonding work tie into. Click any photo to enlarge.
          </p>
          <PoolPhotos items={photos} />

          {/* ---- Open items ---- */}
          <div className="sec-head">
            <h2>Open items to confirm</h2>
            <span className="ln" />
            <span className="ct">before first fix</span>
          </div>
          <div className="items">
            <div className="item"><h4>Total load &amp; feeder</h4><p>Add up lighting, BBQ sockets, jacuzzi and AV to size the poolside DB feeder from the house board, the main RCD and the spare ways.</p></div>
            <div className="item"><h4>Jacuzzi electrical rating</h4><p>Vendor to confirm pump/heater/blower load, phase and isolator location so the electrician can size the dedicated circuit and RCBO.</p></div>
            <div className="item"><h4>BBQ — gas or electric</h4><p>Decide grill type early; if gas, engage a licensed gas service worker and confirm bottle housing / ventilation and counter dimensions.</p></div>
            <div className="item"><h4>Underwater light voltage</h4><p>Confirm pool contractor supplies 12 V SELV fittings + transformer, and where the transformer mounts relative to the poolside DB.</p></div>
            <div className="item"><h4>Speaker zone &amp; amp location</h4><p>AV installer to set speaker count/positions, run speaker cable in conduit, and confirm whether the amp is indoor (AV circuit) or a local outdoor amp on the poolside DB.</p></div>
            <div className="item"><h4>Equipotential bonding</h4><p>Electrician to bond pool rebar, ladder, jacuzzi, BBQ frame, speaker brackets and the DB enclosure into one EQ ring to SS 638, and record the test.</p></div>
            <div className="item"><h4>Conduit &amp; first-fix routes</h4><p>Coordinate all conduit (power, lighting, speaker, control) into the deck slab/walls before tiling — retrofitting outdoor cable runs after finishing is costly.</p></div>
          </div>

          <div className="box info" style={{ marginTop: 22 }}>
            ℹ️&nbsp;
            <span>
              This is a planning outline to align the trades — pool contractor, electrician, AV
              installer, jacuzzi and gas/BBQ vendors. Quantities, loads and the final circuit schedule
              firm up once equipment is selected and the deck layout is fixed.
            </span>
          </div>
        </div>
      </main>
    </DocChrome>
  );
}
