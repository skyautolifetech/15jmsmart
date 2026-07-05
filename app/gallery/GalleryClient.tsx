"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { asset } from "@/app/lib/basePath";

type Photo = { id: number; src: string; w: number; h: number; date: string | null; month: string; monthLabel: string };
type Month = { key: string; label: string; count: number };

export default function GalleryClient({ photos, months }: { photos: Photo[]; months: Month[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? photos : photos.filter((p) => p.month === filter)),
    [filter, photos]
  );

  const step = useCallback(
    (d: number) => {
      setActive((cur) => {
        if (cur === null) return cur;
        return (cur + d + visible.length) % visible.length;
      });
    },
    [visible.length]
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

  const cur = active === null ? null : visible[active];

  return (
    <>
      <div className="gal-filters">
        <button className={`gchip ${filter === "all" ? "on" : ""}`} onClick={() => setFilter("all")}>
          All photos <span>{photos.length}</span>
        </button>
        {months.map((m) => (
          <button key={m.key} className={`gchip ${filter === m.key ? "on" : ""}`} onClick={() => setFilter(m.key)}>
            {m.label} <span>{m.count}</span>
          </button>
        ))}
      </div>

      <div className="gal-grid">
        {visible.map((p, i) => (
          <button className="gal-tile" key={p.id} onClick={() => setActive(i)} aria-label={`Open photo ${p.id}`}>
            <Image
              src={asset(p.src)}
              alt={`Site photo ${p.id}${p.date ? ` taken ${p.date}` : ""}`}
              width={p.w || 1200}
              height={p.h || 1600}
              sizes="(max-width: 560px) 50vw, (max-width: 980px) 33vw, 25vw"
              loading="lazy"
            />
            {p.date && <span className="gal-cap">{p.date}</span>}
          </button>
        ))}
      </div>

      {cur && (
        <div className="lb open" onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <button className="lb-x" onClick={() => setActive(null)} aria-label="Close">×</button>
          <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(cur.src)} alt={`Site photo ${cur.id}`} />
          <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next">›</button>
          <div className="lb-cap">
            {cur.date ? cur.date + " · " : ""}
            {(active ?? 0) + 1} / {visible.length}
          </div>
        </div>
      )}
    </>
  );
}
