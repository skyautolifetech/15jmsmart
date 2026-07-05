"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { asset } from "@/app/lib/basePath";

type Photo = { id: number; src: string; w: number; h: number; date: string | null };

// Photo grid + full-screen viewer for a fixed set of photos (no month filter).
export default function CurtainGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);

  const step = useCallback(
    (d: number) => setActive((cur) => (cur === null ? cur : (cur + d + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, step]);

  const cur = active === null ? null : photos[active];

  return (
    <>
      <div className="gal-grid">
        {photos.map((p, i) => (
          <button className="gal-tile" key={p.id} onClick={() => setActive(i)} aria-label={`Open photo ${i + 1}`}>
            <Image
              src={asset(p.src)}
              alt={`Curtain / window walkthrough photo ${i + 1}`}
              width={p.w || 1200}
              height={p.h || 1600}
              sizes="(max-width: 560px) 50vw, (max-width: 980px) 33vw, 25vw"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {cur && (
        <div className="lb open" onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <button className="lb-x" onClick={() => setActive(null)} aria-label="Close">×</button>
          <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(cur.src)} alt={`Curtain / window walkthrough photo ${(active ?? 0) + 1}`} />
          <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next">›</button>
          <div className="lb-cap">
            {cur.date ? cur.date + " · " : ""}
            {(active ?? 0) + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  );
}
