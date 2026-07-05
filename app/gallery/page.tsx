import TopBar from "@/app/components/TopBar";
import GalleryClient from "./GalleryClient";
import data from "@/app/lib/photos.json";
import "./gallery.css";

export const metadata = { title: "Site Photos — 15 Jalan Merlimau" };

export default function GalleryPage() {
  const range = data.range;
  const fmt = (s: string) =>
    new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <TopBar />
      <header className="hero">
        <div className="grid-bg" />
        <div className="wrap">
          <span className="tag">📷 On-site documentation</span>
          <h1>Site Photos</h1>
          <p className="sub">
            {data.count} progress photos from the project album — electrical first-fix, the gate
            entrance, stairwell and smart-system rough-in. Filter by month; click any photo to open
            the viewer (← → to browse).
          </p>
          {range && (
            <div className="meta">
              <span>
                🗓️ <b>{fmt(range.start)} – {fmt(range.end)}</b>
              </span>
              <span>📁 {data.count} photos</span>
            </div>
          )}
        </div>
      </header>
      <main>
        <div className="wrap">
          <GalleryClient photos={data.photos} months={data.months} />
        </div>
      </main>
    </>
  );
}
