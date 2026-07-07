import Link from "next/link";
import DocChrome from "@/app/components/DocChrome";
import "./ai-services.css";

export const metadata = {
  title: "SKY's AI Team — Special Services Retainer — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * Retainer proposal to Shirley & David: SKY's AI team on call for the
 * family at $5,000/month. Deliberately flexible scope, agreed month by
 * month — renovation support now, running the home for years after,
 * home-business and marketing support, all AI-enabled, delivered by
 * TechNext Asia.
 * ------------------------------------------------------------------ */

const MONTHLY = 5000;
const fmt = (n: number) =>
  "$" + n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ideas = [
  {
    em: "🧭",
    h: "Renovation project support — right now",
    p: <>These months of renovation are stressful and time-consuming for the family. SKY&apos;s team provides <b>complementary project management and coordination support</b> — especially in the areas where the current team is weak or unwilling to support.</>,
  },
  {
    em: "🤖",
    h: "AI agents in your group chats",
    p: <>AI agents join the project group chats and quietly <b>push every decision, quote, photo and promise into a central knowledge base</b> — so nothing said in a chat is ever lost, and any question ("what did the contractor commit to in March?") has an answer.</>,
  },
  {
    em: "🏠",
    h: "Beyond the renovation — running the home",
    p: <>This is not just about renovating the house. It&apos;s about <b>running, maintaining and upgrading the home for many years to come</b> — one team that already knows every system, every vendor and every decision behind it.</>,
  },
  {
    em: "✈️",
    h: "Vendor support & management",
    p: <>The team manages your vendors on your behalf — chasing, scheduling, verifying and escalating — <b>peace of mind when you are travelling</b>, because someone who knows the house is watching it.</>,
  },
  {
    em: "🖥️",
    h: "Local AI server — hardware as a service",
    p: <>A <b>local AI server installed in the server rack</b>, provisioned as part of the monthly cost (hardware-as-a-service). It runs any AI-related services available <b>now or in the future</b> — private, in-house, upgraded by us as the technology moves.</>,
  },
  {
    em: "🧪",
    h: "New services, continuously",
    p: <>SKY is still developing new services — <b>as new capabilities come online, they become available to the family first</b>. The retainer is a front-row seat to what a small, fast AI team can do.</>,
  },
];

const bizServices = [
  "Business automation",
  "AI automation",
  "Workflow automation",
  "Management consultancy",
  "Odoo ERP implementation (odoo.com)",
];

const marketing = ["Website", "Ads", "AI marketing automations"];

export default function AiServicesPage() {
  return (
    <DocChrome slug="ai-services">
      <div className="doc-svc">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">🤝 SKY&apos;s AI Team · Retainer Proposal</span>
            <h1>
              Special Services — <span className="svc-accent">SKY&apos;s AI Team</span>
            </h1>
            <p className="sub">
              A flexible monthly retainer for Shirley and David: SKY&apos;s AI team on call for the
              family — renovation support now, running the home for years after, and AI-powered
              support for the family&apos;s businesses. Services you won&apos;t find in the market,
              AI-enabled as much as possible.
            </p>
            <div className="meta">
              <span>📍 15 Jalan Merlimau, Novena</span>
              <span>💲 {fmt(MONTHLY)}/month · flexible scope</span>
              <span>🏢 Delivered by TechNext Asia</span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* honest framing */}
            <div className="flexnote">
              <span className="ic">🧩</span>
              <div>
                <h3>Deliberately flexible — read this first</h3>
                <p>
                  The scope and deliverables are <b>not fixed yet, by design</b>. Each month the
                  service flexes to what the family actually needs — <b>some months the support will
                  be higher, some months lower</b>, depending on your needs and availability. The aim
                  is simple: provide services that are <b>not found in the market, or hard to find</b>,
                  AI-enabled wherever possible — and deliver great value when you need it.
                </p>
              </div>
            </div>

            {/* intro */}
            <div className="intro">
              <p>
                Dear Shirley and David, every proposal on this site covers a <b>system</b> — network,
                lighting, electrical, automation. This one covers something none of them do:{" "}
                <b>a team</b>. For {fmt(MONTHLY)} a month, SKY&apos;s AI team becomes the family&apos;s
                standing capability — through the renovation, into daily life at the house, and into
                the family&apos;s businesses.
              </p>
              <div className="pillars">
                <div className="pillar"><div className="pi">💎</div><div className="pt">Rare by design</div><div className="pd">Services not found in the market, or genuinely hard to find.</div></div>
                <div className="pillar"><div className="pi">🤖</div><div className="pt">AI-first</div><div className="pd">Every service AI-enabled as much as possible.</div></div>
                <div className="pillar"><div className="pi">🔄</div><div className="pt">Flexible monthly</div><div className="pd">Scope agreed month by month around your needs.</div></div>
                <div className="pillar"><div className="pi">📈</div><div className="pt">Long-term partner</div><div className="pd">Renovation now — running the home for years after.</div></div>
              </div>
            </div>

            {/* ideas */}
            <div className="sec-head">
              <h2>01 · Ideas on the table</h2>
              <span className="ln" />
              <span className="ct">up for discussion</span>
            </div>
            <p className="lead">
              A starting menu, not a fixed list — each month we agree where the team&apos;s time goes.
            </p>
            <div className="ideas">
              {ideas.map((i) => (
                <div className="idea" key={i.h}>
                  <div className="ih"><span className="em">{i.em}</span>{i.h}</div>
                  <p>{i.p}</p>
                </div>
              ))}
            </div>

            {/* home business */}
            <div className="sec-head">
              <h2>02 · Home-business support</h2>
              <span className="ln" />
              <span className="ct">exclusive to the family</span>
            </div>
            <p className="lead">
              Support for <b>Bluemoon Secrets Chamber</b>{" "}
              (<a href="https://shopee.sg/bluemoonsecrets" target="_blank" rel="noopener noreferrer" style={{ color: "#6d28d9", fontWeight: 700 }}>shopee.sg/bluemoonsecrets</a>)
              — or any other home-based business the family runs.
            </p>
            <div className="chips">
              {bizServices.map((s, i) => (
                <span className="c" key={s}><span className="n">{String(i + 1).padStart(2, "0")}</span>{s}</span>
              ))}
            </div>
            <div className="family">
              👨‍👩‍👧‍👦 <b>Family-only.</b> This service tier is available exclusively to{" "}
              <b>David, Shirley, Darren + Yuki, and Denise</b> — for Bluemoon Secrets Chamber or any
              other home business they run.
            </div>

            {/* marketing */}
            <div className="sec-head">
              <h2>03 · Marketing services</h2>
              <span className="ln" />
              <span className="ct">for the businesses</span>
            </div>
            <div className="chips">
              {marketing.map((s, i) => (
                <span className="c" key={s}><span className="n">{String(i + 1).padStart(2, "0")}</span>{s}</span>
              ))}
            </div>

            {/* how the month works */}
            <div className="sec-head">
              <h2>04 · How each month works</h2>
              <span className="ln" />
              <span className="ct">simple cadence</span>
            </div>
            <div className="flow">
              <div className="step"><div className="n">1</div><h4>Check-in</h4><p>A short conversation at the start of the month: what&apos;s hurting, what&apos;s coming up, where the team should lean in.</p></div>
              <div className="step"><div className="n">2</div><h4>The team works</h4><p>PM support, chat-agent building, vendor chasing, business automation, marketing — whatever this month&apos;s mix is.</p></div>
              <div className="step"><div className="n">3</div><h4>Show &amp; adjust</h4><p>What got done, what it changed, and what next month should look like. Higher some months, lower others — always honest.</p></div>
            </div>

            {/* team */}
            <div className="sec-head">
              <h2>05 · The team behind it</h2>
              <span className="ln" />
              <span className="ct">TechNext Asia</span>
            </div>
            <div className="team">
              <h3>TechNext Asia</h3>
              <p>
                A new and growing team positioned to be strong in <b>AI and ERP solutions</b> —
                headquartered in <b>Singapore</b>, with offices in <b>Vietnam</b> and the{" "}
                <b>Philippines</b>. Small enough to move fast for one family; capable enough to
                support global companies.
              </p>
              <div className="creds">
                <div className="cred"><div className="cn">TSMC</div><p>HR support for engineers.</p></div>
                <div className="cred"><div className="cn">Qualcomm</div><p>Automation work for global shipment operations.</p></div>
                <div className="cred"><div className="cn">Hirsch Dynamics</div><p>Global dental group with 25 brands.</p></div>
              </div>
            </div>

            {/* investment */}
            <div className="sec-head">
              <h2>06 · Investment</h2>
              <span className="ln" />
              <span className="ct">one retainer</span>
            </div>
            <div className="tbl-wrap">
              <table className="svc">
                <thead>
                  <tr><th>Service</th><th className="num">Monthly</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      SKY&apos;s AI Team — special services retainer
                      <span className="sub">flexible monthly scope · renovation & home support · home-business & marketing services · local AI server included as hardware-as-a-service</span>
                    </td>
                    <td className="num">{fmt(MONTHLY)}/mth</td>
                  </tr>
                  <tr className="tot-row">
                    <td>Total</td>
                    <td className="num">{fmt(MONTHLY)}/mth</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="box info">
              ℹ️&nbsp;
              <span>
                This is the same {fmt(MONTHLY)}/month AI-services subscription referenced in the{" "}
                <Link href="/home-automation">Home Assistant proposal</Link> and the{" "}
                <Link href="/master-plan">Master Plan</Link> budget — shown here in its full scope:
                the home&apos;s AI concierge is one part of what the team delivers each month.
              </span>
            </div>

            {/* CTA */}
            <div className="cta">
              <h3>Shall we start this month?</h3>
              <p>
                The renovation is the perfect proving ground — let the team take the coordination
                weight off the family now, build the knowledge base as decisions happen, and grow
                into running the home and supporting the businesses from there. New services are
                being developed continuously, and the family gets them first.
              </p>
            </div>
          </div>
        </main>
      </div>
    </DocChrome>
  );
}
