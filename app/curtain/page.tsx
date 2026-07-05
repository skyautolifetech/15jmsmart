import DocChrome from "@/app/components/DocChrome";
import CurtainGallery from "./CurtainGallery";
import data from "@/app/lib/photos.json";
import "../gallery/gallery.css";
import "./curtain.css";

export const metadata = {
  title: "Curtain & Blind Installation Review — 15 Jalan Merlimau",
};

const TODAY = "2026-06-25";

export default function CurtainPage() {
  const todays = data.photos.filter((p) => p.date === TODAY);

  return (
    <>
      <DocChrome slug="curtain">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">🪟 Interiors · Window treatments</span>
            <h1>
              Curtain &amp; Blind <span className="curtain-accent">Installation Review</span>
            </h1>
            <p className="sub">
              Walkthrough of every curtain track and blind across 15 Jalan Merlimau. The headline:
              of all the window treatments installed, only one track is correctly fitted — and even
              that one is electronic but not smart. The rest need rework.
            </p>
            <div className="meta">
              <span>📍 Novena, Singapore</span>
              <span>📅 Site walkthrough — 25 June 2026</span>
              <span>
                📷 <b>{todays.length} photos taken today</b>
              </span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* The two findings */}
            <div className="findings">
              <div className="finding ok">
                <div className="fh">
                  <span className="badge">✓ Correct</span>
                  <span className="count">1</span>
                </div>
                <h3>One curtain track correctly installed</h3>
                <p>
                  Exactly one curtain track on site is installed correctly. It is an{" "}
                  <b>electronic (motorised) track</b> — but it is <b>not smart</b>: there is no app,
                  voice or home-automation integration, so it cannot be scheduled or controlled
                  remotely and is not tied into the smart-home system.
                </p>
              </div>

              <div className="finding bad">
                <div className="fh">
                  <span className="badge">✗ Needs rework</span>
                  <span className="count">Rest</span>
                </div>
                <h3>Everything else is sub-standard</h3>
                <p>
                  Every other window treatment is either an <b>improperly installed curtain</b>, a{" "}
                  <b>manual curtain track</b>, or one of <b>a few blinds</b>. None are motorised or
                  smart, and the improperly installed ones require correction before handover.
                </p>
                <div className="chips">
                  <span className="c">Improperly installed curtains</span>
                  <span className="c">Manual curtain tracks</span>
                  <span className="c">A few blinds</span>
                </div>
              </div>
            </div>

            <div className="note">
              ℹ️&nbsp;
              <span>
                <b>Smart-home implication:</b> only one track is even motorised, and it is not
                connected to the smart-home system. To deliver app / scheduled / scene-based curtain
                control, the remaining tracks would need motorising and the existing motorised track
                would need integrating into the automation controller.
              </span>
            </div>

            {/* Photos taken today */}
            <div className="sec-head">
              <h2>Site walkthrough — 25 June 2026</h2>
              <span className="ln" />
              <span className="ct">{todays.length} photos</span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "14px", margin: "0 0 18px" }}>
              On-site photos captured today documenting the curtain tracks, windows and blinds
              throughout the house. Click any photo to enlarge (← → to browse).
            </p>
            <CurtainGallery photos={todays} />
          </div>
        </main>
      </DocChrome>
    </>
  );
}
