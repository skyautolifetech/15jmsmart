import { Fragment } from "react";
import DocChrome from "@/app/components/DocChrome";
import "./vendors.css";

export const metadata = {
  title: "Vendors & Contacts Directory — 15 Jalan Merlimau",
};

/* ------------------------------------------------------------------ *
 * Single directory of every vendor / contact on the project, compiled
 * from the working inventory list: the active workstream contacts
 * first, then the original ("OLD") vendor list from the main build.
 * ------------------------------------------------------------------ */

type Contact = {
  scope: string;
  zh?: string;
  vendor?: string;
  person?: string;
  phone?: string; // digits for tel:
  phoneLabel?: string;
  link?: string; // wa.me / other URL
  linkLabel?: string;
  status: "active" | "new" | "owner" | "finding" | "tbc";
  note?: string;
};

const statusLabel: Record<Contact["status"], string> = {
  active: "Engaged",
  new: "New option",
  owner: "Owner-managed",
  finding: "Finding options",
  tbc: "TBC",
};

type Group = { name: string; rows: Contact[] };

const groups: Group[] = [
  {
    name: "Pool & outdoor",
    rows: [
      { scope: "Swimming pool", vendor: "Kai Jia Builder Pte Ltd", person: "Chin Chwee Lin", phone: "93887881", phoneLabel: "9388 7881", status: "active" },
      { scope: "Swimming pool — new option", person: "Aaron Leong", phone: "98448463", phoneLabel: "9844 8463", status: "new" },
      { scope: "Pool decking", person: "Chloe", phone: "81115346", phoneLabel: "8111 5346", status: "active" },
      { scope: "Jacuzzi — Lucien outdoor whirlpool", vendor: "Inovo", link: "https://inovo.com.sg/product/luxury-lucien-outdoor-jacuzzi-whirlpool-hot-tub-spa/", linkLabel: "product page", status: "active", note: "1× near existing handrail, pool area" },
      { scope: "Swim jet", vendor: "iGarden", link: "https://www.igarden.ai/swim_jet_x", linkLabel: "product page", status: "tbc" },
      { scope: "Landscaping", vendor: "—", status: "owner", note: "Sky will settle directly" },
    ],
  },
  {
    name: "Doors, stairs & lift",
    rows: [
      { scope: "Motorised main door (Accessco)", vendor: "Accessco", person: "Anthony Ma", phone: "83887789", phoneLabel: "8388 7789", status: "active" },
      { scope: "Master bedroom door", person: "WeChat contact 1", status: "active", note: "coordinated via WeChat" },
      { scope: "L2 bedroom doors (8DOORS)", vendor: "8DOORS", status: "active" },
      { scope: "Sliding door", status: "tbc" },
      { scope: "Marble stairs", person: "WeChat contact 2", status: "active", note: "coordinated via WeChat" },
      { scope: "Stair (works)", status: "finding", note: "options being sourced" },
      { scope: "Lift", vendor: "Schindler Lifts (Singapore) Pte Ltd", person: "Aaron", phone: "84689609", phoneLabel: "8468 9609", status: "active" },
    ],
  },
  {
    name: "AV, comfort & appliances",
    rows: [
      { scope: "KTV", link: "https://wa.me/6593521395", linkLabel: "WhatsApp", status: "active" },
      { scope: "Sonos (multi-room audio)", link: "https://wa.me/6597536326", linkLabel: "WhatsApp", status: "active" },
      { scope: "Home diffuser", person: "Namste", phone: "8617702076975", phoneLabel: "+86 177 0207 6975", status: "active", note: "testing 1 unit; final qty to be decided by client" },
      { scope: "Solar PV", vendor: "Global Alliance Energy Pte Ltd", person: "Lee Wai Kiat", phone: "92960616", phoneLabel: "9296 0616", status: "active", note: "dongle ref: Dongle-HV2330365300" },
      { scope: "Laundry rack", vendor: "Steigen", status: "active" },
    ],
  },
];

const oldVendors: { cat: string; zh: string; vendor: string; person: string; phone: string; phoneLabel: string }[] = [
  { cat: "Swimming Pool", zh: "游泳池", vendor: "Kai Jia Builder Pte Ltd", person: "Chin Chwee Lin", phone: "93887881", phoneLabel: "9388-7881" },
  { cat: "Kitchen Equipment", zh: "煤气灶台", vendor: "Q'son Kitchen Equipment Pte Ltd", person: "Wei Dong", phone: "92373888", phoneLabel: "9237-3888" },
  { cat: "Kitchen Appliance", zh: "厨房家电", vendor: "V-ZUG", person: "Mr Goh", phone: "92980039", phoneLabel: "9298-0039" },
  { cat: "Solar PV System", zh: "太阳能", vendor: "Global Alliance Energy Pte Ltd", person: "Lee Wai Kiat", phone: "92960616", phoneLabel: "9296-0616" },
  { cat: "Wine Cellar", zh: "酒窖", vendor: "Celsius Equipment Pte Ltd", person: "Phillp Tan", phone: "98223700", phoneLabel: "9822-3700" },
  { cat: "Lift", zh: "电梯", vendor: "Schindler Lifts (Singapore) Pte Ltd", person: "Aaron", phone: "84689609", phoneLabel: "8468-9609" },
  { cat: "Landscape", zh: "草坪园景", vendor: "Mao Sheng Quanji Landscaping Design Pte Ltd.", person: "Sunny Xia", phone: "97565675", phoneLabel: "9756-5675" },
  { cat: "Aircon & Electrician", zh: "空调及电工", vendor: "Indoxing Group Pte Ltd", person: "Chen Kaitao", phone: "89463395", phoneLabel: "8946-3395" },
  { cat: "Glass Door & Windows", zh: "玻璃门窗", vendor: "Xinhe Engineering Pte Ltd", person: "Sally", phone: "87623122", phoneLabel: "8762-3122" },
];

export default function VendorsPage() {
  const activeCount = groups.reduce((s, g) => s + g.rows.length, 0);
  return (
    <DocChrome slug="vendors">
      <div className="doc-vend">
        <header className="hero">
          <div className="grid-bg" />
          <div className="wrap">
            <span className="tag">📇 Project Directory</span>
            <h1>
              Vendors &amp; <span className="vend-accent">Contacts</span>
            </h1>
            <p className="sub">
              Every vendor and contact on the 15 Jalan Merlimau project in one place — the active
              workstream contacts first, then the original vendor list from the main build for
              reference.
            </p>
            <div className="meta">
              <span>📍 Novena, Singapore</span>
              <span>📇 {activeCount} active workstream contacts</span>
              <span>🗄️ {oldVendors.length} original-build vendors</span>
            </div>
          </div>
        </header>

        <main>
          <div className="wrap">
            {/* active contacts */}
            <div className="sec-head">
              <h2>Active workstream contacts</h2>
              <span className="ln" />
              <span className="ct">from the working inventory list</span>
            </div>
            <div className="tbl-wrap">
              <table className="vend">
                <thead>
                  <tr>
                    <th>Scope</th>
                    <th>Vendor / contact</th>
                    <th>Phone / link</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {groups.map((g) => (
                    <Fragment key={g.name}>
                      <tr className="grp"><td colSpan={4}>{g.name}</td></tr>
                      {g.rows.map((r) => (
                        <tr key={r.scope}>
                          <td>
                            {r.scope}
                            {r.note && <span className="sub">{r.note}</span>}
                          </td>
                          <td>
                            {r.vendor && <b>{r.vendor}</b>}
                            {r.vendor && r.person && <br />}
                            {r.person}
                            {!r.vendor && !r.person && "—"}
                          </td>
                          <td>
                            {r.phone && <a href={`tel:${r.phone.length > 8 ? "+" + r.phone : "+65" + r.phone}`}>{r.phoneLabel}</a>}
                            {r.phone && r.link && <br />}
                            {r.link && (
                              <a href={r.link} target="_blank" rel="noopener noreferrer">
                                {r.linkLabel ?? r.link}
                              </a>
                            )}
                            {!r.phone && !r.link && "—"}
                          </td>
                          <td><span className={`st st-${r.status}`}>{statusLabel[r.status]}</span></td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* old vendors */}
            <div className="sec-head">
              <h2>Original-build vendors</h2>
              <span className="ln" />
              <span className="ct">for reference</span>
            </div>
            <p className="lead">
              The vendor list from the original build — kept for warranty questions, as-built
              knowledge and re-engagement where a system is being retained.
            </p>
            <div className="tbl-wrap">
              <table className="vend">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Vendor</th>
                    <th>Contact person</th>
                    <th>Phone</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {oldVendors.map((v) => (
                    <tr key={v.cat}>
                      <td>{v.cat}<span className="zh">{v.zh}</span></td>
                      <td><b>{v.vendor}</b></td>
                      <td>{v.person}</td>
                      <td><a href={`tel:+65${v.phone}`}>{v.phoneLabel}</a></td>
                      <td><span className="st st-old">Old</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="box info">
              ℹ️&nbsp;
              <span>
                <b>Keeping this current.</b> This directory mirrors the working inventory sheet —
                when a contact changes or a workstream is awarded, update it here so the whole team
                (and every proposal on this site) points at one source of truth. Phone numbers are
                Singapore numbers unless prefixed otherwise.
              </span>
            </div>
          </div>
        </main>
      </div>
    </DocChrome>
  );
}
