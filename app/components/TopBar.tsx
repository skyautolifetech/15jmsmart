import Link from "next/link";

// Lightweight site nav (new for the multi-page Next.js version).
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap row">
        <Link href="/" className="home">
          <span className="b" /> 15 Jalan Merlimau
        </Link>
        <nav>
          <Link href="/">Hub</Link>
          <Link href="/master-plan">Master Plan</Link>
          <Link href="/unifi-bom">UniFi BOM</Link>
          <Link href="/home-automation">Automation</Link>
          <Link href="/gate-entrance">Gate &amp; Parcel</Link>
          <Link href="/motorised-doors">Doors</Link>
          <Link href="/curtain">Curtains</Link>
          <Link href="/pool-area">Pool Area</Link>
          <Link href="/robotics">Robotics</Link>
          <Link href="/wiring">Wiring</Link>
          <Link href="/gallery">Site Photos</Link>
        </nav>
      </div>
    </div>
  );
}
