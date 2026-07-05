import Link from "next/link";
import { groups, allDocs } from "./lib/docs";
import Reveal from "./components/Reveal";
import TopBar from "./components/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />

      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">🏛️ AutoLifeTech · Smart Home Architecture</span>
          <h1>15 Jalan Merlimau</h1>
          <p className="sub">
            A world-class smart home, architected end to end — Home Assistant,
            Yeelight Pro, UniFi, zigbee2mqtt, a wired-first backbone, robotics
            and AI. Start with the Master Plan; every design, engineering and
            costing document hangs off it.
          </p>
          <div className="meta">
            <span>📍 Novena, Singapore</span>
            <span>🏠 2-storey detached dwelling · basement · attic · pool</span>
            <span>
              📄 <b>{allDocs.length} documents</b>
            </span>
          </div>
        </div>
      </header>

      <main>
        <div className="wrap">
          {groups.map((group) => (
            <section className="group" key={group.name}>
              <div className="gh">
                <h2>{group.name}</h2>
                <span className="ln" />
                <span className="ct">
                  {group.docs.length} doc{group.docs.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="grid">
                {group.docs.map((doc) => (
                  <Link
                    href={`/${doc.slug}`}
                    className={`card ${doc.accent} reveal`}
                    key={doc.slug}
                  >
                    <div className="top">
                      <div className="ic">{doc.icon}</div>
                      <span className="pill">{doc.pill}</span>
                    </div>
                    <h3>{doc.title}</h3>
                    <p>{doc.blurb}</p>
                    <span className="go">
                      Open <span className="ar">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="site">
        <div className="wrap">
          <span>
            <b>15 Jalan Merlimau</b> — Smart Home Architecture by{" "}
            <b>AutoLifeTech</b>. All documents are working deliverables for the
            project.
          </span>
          <div className="live">
            <span className="dot" /> Rebuilt with Next.js
          </div>
        </div>
      </footer>

      <Reveal />
    </>
  );
}
