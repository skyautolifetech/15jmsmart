"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { asset } from "@/app/lib/basePath";

type Item = { src: string; w: number; h: number; caption: string };

// Thumbnail grid + full-screen viewer for the pool-area site photos.
export default function PoolPhotos({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);

  const step = useCallback(
    (d: number) => setActive((c) => (c === null ? c : (c + d + items.length) % items.length)),
    [items.length]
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

  const cur = active === null ? null : items[active];

  return (
    <>
      <div className="photo-grid">
        {items.map((it, i) => (
          <figure className="photo-tile" key={it.src}>
            <button onClick={() => setActive(i)} aria-label={`Open ${it.caption}`}>
              <Image src={asset(it.src)} alt={it.caption} width={it.w} height={it.h} sizes="(max-width: 700px) 50vw, 33vw" loading="lazy" />
            </button>
            <figcaption>{it.caption}</figcaption>
          </figure>
        ))}
      </div>

      {cur && (
        <div className="lb open" onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <button className="lb-x" onClick={() => setActive(null)} aria-label="Close">×</button>
          <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(cur.src)} alt={cur.caption} />
          <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next">›</button>
          <div className="lb-cap">{cur.caption} · {(active ?? 0) + 1} / {items.length}</div>
        </div>
      )}
    </>
  );
}
