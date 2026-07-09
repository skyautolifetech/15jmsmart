// Single source of truth for the document hub. The homepage renders groups +
// cards from this; each doc page reuses the metadata for its breadcrumb/title.

export type Doc = {
  slug: string;
  title: string;
  blurb: string;
  pill: string;
  icon: string;
  accent: "rev" | "acmv" | "light" | "parcel" | "spec" | "scope" | "curtain" | "door" | "bom" | "pool" | "robot" | "wire" | "ha" | "master";
};

export type DocGroup = {
  name: string;
  docs: Doc[];
};

export const groups: DocGroup[] = [
  {
    name: "The Master Plan",
    docs: [
      {
        slug: "master-plan",
        title: "The Master Plan — Smart Home Architecture",
        blurb:
          "The architect's complete blueprint for 15 Jalan Merlimau — an eight-layer, wired-first, local-first stack (Home Assistant · Yeelight Pro · UniFi · zigbee2mqtt), 176+ device types, per-floor programme, budget roll-up, robotics & AI roadmap, and the index to every document on this site.",
        pill: "Blueprint",
        icon: "🏛️",
        accent: "master",
      },
    ],
  },
  {
    name: "Engineering Reviews",
    docs: [
      {
        slug: "electrical",
        title: "Electrical SLD & Workmanship Review",
        blurb:
          "Independent critique of the Single Line Diagram (Rev B): non-discriminating 30 mA RCCBs, four condensers on one RCD, and on-site workmanship defects. With the latest 4-sheet SLD shop drawing and a summary of the preliminary contractor quotes.",
        pill: "Report",
        icon: "⚡",
        accent: "rev",
      },
      {
        slug: "electrical-costing",
        title: "Electrical Works — Preliminary Costing",
        blurb:
          "The contractor quotation transcribed line by line (identity withheld) — installation works $82,469.40 inc-GST — with all four SLD shop-drawing sheets embedded, next steps (electrical team + SKY to create a new plan) and the cove-ceiling rework blockers. Preliminary; the final amount could run ~50% higher.",
        pill: "Costing",
        icon: "🧾",
        accent: "rev",
      },
      {
        slug: "acmv-analysis",
        title: "ACMV Thermal Analysis",
        blurb:
          "Why 15 Jalan Merlimau runs hot — installed VRV capacity vs. the heat-load calc, root-cause diagnosis and fix options with cost comparison.",
        pill: "Analysis",
        icon: "❄️",
        accent: "acmv",
      },
      {
        slug: "stair-lighting",
        title: "Stair Lighting Plan (OLD)",
        blurb:
          "OLD — retained for reference only. Superseded by the combined Lighting Design Proposal & Schedule.",
        pill: "Old",
        icon: "💡",
        accent: "light",
      },
      {
        slug: "lighting-proposal",
        title: "Lighting Design Proposal & Schedule",
        blurb:
          "The whole-house lighting document — layered design with Flexify Concept luminaires (anti-flicker, CRI 93+, warm–cool dimmable), Yeelight Pro smart switches + required Bluetooth mesh hub, lux targets and scenes, plus the full per-floor schedule (123 downlights counted, final count may reach ~200; outdoor lights from a local supplier) with an indicative BOM.",
        pill: "Proposal",
        icon: "✨",
        accent: "light",
      },
    ],
  },
  {
    name: "Parcel Delivery System",
    docs: [
      {
        slug: "gate-entrance",
        title: "Smart Gate & Entrance Proposal",
        blurb:
          "Gate-entrance & parcel-delivery proposal — access methods, front-panel layout, delivery workflows and on-site photos.",
        pill: "Proposal",
        icon: "🚪",
        accent: "parcel",
      },
      {
        slug: "parcel-final",
        title: "Parcel System — Final Plan",
        blurb:
          "The finalised plan for the smart parcel / delivery-locker system at the gate entrance.",
        pill: "Plan",
        icon: "📦",
        accent: "parcel",
      },
    ],
  },
  {
    name: "Interiors & Window Treatments",
    docs: [
      {
        slug: "curtain",
        title: "Curtain & Blind Installation Review",
        blurb:
          "Walkthrough of the curtain tracks and blinds across the house — one correctly-installed electronic track, the rest improperly installed or manual, plus a few blinds. With on-site photos from 25 June 2026.",
        pill: "Review",
        icon: "🪟",
        accent: "curtain",
      },
    ],
  },
  {
    name: "Infrastructure & Cabling Guide",
    docs: [
      {
        slug: "wiring",
        title: "Future-Proof Home Wiring & Cabling",
        blurb:
          "A complete reference to the structured-cabling backbone of a luxury, future-proof home — every cable explained: Cat6A/Cat8 data, fibre, coax, HDMI/HDBaseT AV, KNX/DALI control, speaker, CCTV/access, plus power, pathways and the central rack. Grounded in TIA-570/568, ISO/IEC 11801 and BICSI.",
        pill: "Guide",
        icon: "🧬",
        accent: "wire",
      },
    ],
  },
  {
    name: "Network, Security & Access (UniFi)",
    docs: [
      {
        slug: "unifi-bom",
        title: "UniFi Smart-Home Proposal — Network · CCTV · Access · Sensors",
        blurb:
          "Owner-facing smart-home proposal on the UniFi platform — Network/WiFi, CCTV (Protect), Access (door access, LPR, gates) and life-safety Sensors. Each system has a product video, benefits and an itemised equipment + installation breakdown, plus optional fibre backbone & 5G backup, GST and a grand total.",
        pill: "Proposal",
        icon: "🧾",
        accent: "bom",
      },
    ],
  },
  {
    name: "Home Automation (Home Assistant)",
    docs: [
      {
        slug: "home-automation",
        title: "Home Automation Programming — Home Assistant Proposal",
        blurb:
          "One brain for the whole house: every subsystem — UniFi security, lighting, curtains, ACMV, doors & gates, sensors, pool, energy — programmed into a private, local-first Home Assistant platform. All-in-one programming $30,000, pre-configured Intel NUC + Zigbee mesh, and an AI concierge subscription (see SKY's AI Team retainer).",
        pill: "Proposal",
        icon: "🧠",
        accent: "ha",
      },
      {
        slug: "ai-services",
        title: "SKY's AI Team — Special Services Retainer",
        blurb:
          "A flexible monthly retainer for Shirley & David: renovation PM & coordination support, AI agents feeding a central knowledge base, vendor management while travelling, a local AI server (hardware-as-a-service), home-business support (Bluemoon Secrets Chamber — automation, Odoo ERP, consultancy) and marketing services. Delivered by TechNext Asia.",
        pill: "Retainer",
        icon: "🤝",
        accent: "ha",
      },
    ],
  },
  {
    name: "Access & Motorised Doors",
    docs: [
      {
        slug: "motorised-doors",
        title: "Motorised Doors & Gates — UniFi Access Plan",
        blurb:
          "Scope & ownership for every motorised opening — sliding doors (L1 kitchen, L3 toilet), add-on door motors (Accessco), the L2 8DOORS bedroom leaves, and the front / side / back gates (gate company & UniFi installer). Plus the W42 wiring diagram and locking strategy.",
        pill: "Plan",
        icon: "🚪",
        accent: "door",
      },
      {
        slug: "w42-spec",
        title: "HDKJK007 / W42 — Spec Sheet (English)",
        blurb:
          "Full English translation of the W42 door-opener manufacturer spec sheet — specs, control interfaces, electrical characteristics, an English terminal map and the original dimension / mounting / wiring diagrams.",
        pill: "Datasheet",
        icon: "📘",
        accent: "door",
      },
    ],
  },
  {
    name: "Outdoor & Landscape",
    docs: [
      {
        slug: "pool-area",
        title: "Outdoor Pool Area Plan",
        blurb:
          "Services plan for the pool deck — layered lighting (IP68 underwater, deck & feature), a dedicated weatherproof poolside electrical DB, outdoor speakers, the BBQ pit, and the jacuzzi. Every wet-zone circuit is 30 mA RCD-protected and equipotentially bonded.",
        pill: "Plan",
        icon: "🏊",
        accent: "pool",
      },
    ],
  },
  {
    name: "Robotics & Future Automation",
    docs: [
      {
        slug: "robotics",
        title: "The Robotic Home — Whole-House Automation Plan",
        blurb:
          "A forward design for 15 Jalan Merlimau as a fully robot-ready home — a humanoid household robot, a per-floor robot-vacuum fleet, and a dedicated robot lift so machines move between basement, L1, L2 and attic on their own. Charging, navigation (UWB), door integration with UniFi Access, a per-floor plan and a phased roadmap.",
        pill: "Vision",
        icon: "🤖",
        accent: "robot",
      },
    ],
  },
{
    name: "Project Directory",
    docs: [
      {
        slug: "vendors",
        title: "Vendors & Contacts Directory",
        blurb:
          "Every vendor and contact on the project in one table — active workstream contacts (pool, doors, lift, AV, solar, appliances) with phone/WhatsApp links and status, plus the original-build vendor list kept for reference.",
        pill: "Directory",
        icon: "📇",
        accent: "scope",
      },
    ],
  },
];

export const allDocs: Doc[] = groups.flatMap((g) => g.docs);

export function getDoc(slug: string): Doc | undefined {
  return allDocs.find((d) => d.slug === slug);
}
