"use client";

import { useEffect, useRef } from "react";

// Runs a document's original inline JavaScript after its HTML has mounted.
// The captured scripts are self-contained vanilla JS that query elements by
// id/class inside the doc body (progress bar, scroll-reveal, count-up stats,
// the leakage-gauge animation, lightbox, active-nav highlight). We execute
// them once on mount by injecting a real <script> element so they behave
// exactly as on the original static page.
export default function DocScript({ js }: { js: string }) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return; // guard against StrictMode double-invoke in dev
    ran.current = true;
    const el = document.createElement("script");
    el.type = "text/javascript";
    el.text = js;
    document.body.appendChild(el);
    return () => {
      el.remove();
    };
  }, [js]);
  return null;
}
