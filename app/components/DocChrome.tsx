import Link from "next/link";
import { getDoc } from "@/app/lib/docs";

// Shared chrome for every document route: a slim "back to hub" bar with the
// doc title as a breadcrumb, then the doc's own content.
export default function DocChrome({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const doc = getDoc(slug);
  return (
    <>
      <div className="docbar">
        <div className="wrap row">
          <Link href="/" className="back">
            ← Document Hub
          </Link>
          {doc && <span className="crumb">/ {doc.title}</span>}
        </div>
      </div>
      {children}
    </>
  );
}
