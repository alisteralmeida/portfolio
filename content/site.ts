/**
 * content/site.ts — single source of truth for ALL site copy and data.
 * Edit text, stats, case studies, experience, and contact info here;
 * no component changes needed.
 *
 * Logos: drop official logo files into /public/logos and set the `logo`
 * field to the path (e.g. "/logos/boomerangfx.svg"). While `logo` is null
 * (or the file 404s), the UI gracefully falls back to the `monogram`.
 */

export type Stat = {
  /** Numeric value the count-up animates to. */
  value: number;
  /** Rendered before the number, e.g. "$" or "up to ". */
  prefix?: string;
  /** Rendered after the number, e.g. "M+", "%+", "x". */
  suffix?: string;
  /** Decimal places to show while counting (default 0). */
  decimals?: number;
  label: string;
};

export type Metric = Stat;

export type CaseStudy = {
  /** Anonymized client code — also used as the logo monogram fallback. */
  code: string;
  title: string;
  /** Category tag shown on the card. */
  category: string;
  channel: string;
  /** The numbers are the hero of each card — first metric is the headline. */
  metrics: Metric[];
  /** One-line strategy. */
  strategy: string;
  /** Path under /public/logos, or null to use the monogram. */
  logo: string | null;
  /** Results screenshot (Ads Manager / analytics proof), or null. */
  shot: { src: string; width: number; height: number; alt: string } | null;
};

export type ExperienceEntry = {
  role: string;
  org: string;
  dates: string;
  /** Initials shown until an official logo file is provided. */
  monogram: string;
  logo: string | null;
};

export type CapabilityGroup = {
  title: string;
  items: string[];
};

const stats: Stat[] = [
  { value: 3, prefix: "$", suffix: "M+", label: "ad spend managed" },
  { value: 12000, suffix: "+", label: "qualified leads generated" },
  { value: 7, prefix: "$", suffix: "M+", label: "revenue driven" },
  { value: 65, suffix: "+", label: "clinic locations" },
  { value: 45, suffix: "%+", label: "cost-per-lead reduction" },
  { value: 6, prefix: "up to ", suffix: "x", label: "ROAS" },
];

export const site = {
  meta: {
    title: "Alister Almeida | AI-Powered Performance Marketing",
    description:
      "AI-powered performance marketing: paid media, automation, and full-funnel builds that turn ad spend into pipeline.",
    url: "https://alisteralmeida.com", // update when the domain is live
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    name: "Alister Almeida",
    role: "AI-Powered Performance Marketing · Paid Media · Automation",
    hook: "I turn ad spend into pipeline. AI-driven funnels, paid media, and automation for brands that want revenue, not just clicks. 40+ brands, 15 industries, 5 countries.",
    scrollCue: "Scroll",
  },

  stats,

  about: {
    heading: "About",
    portrait: {
      src: "/images/alister.webp",
      alt: "Alister Almeida, portrait",
      width: 409,
      height: 512,
    },
    lead: "My marketing journey started at 16. Since then I've scaled every venture I've taken on.",
    body: "From launching QuickMall.in during the pandemic (250+ orders a day across 3 cities) to co-founding Infivision Media, I have run campaigns for 40+ brands across 15 industries and 5 countries, including Orange Theory Fitness, RE/MAX, BoomerangFX, Times Group, Doritos, and Melinda's. Beyond paid media, I build websites, engineer AI automations, and design complete push-and-pull funnels that attract, nurture, and convert across Google, Meta, and CRM.",
  },

  work: {
    heading: "Client Results",
    cases: [
      {
        code: "RDM",
        title: "Aesthetics Clinic · Search Domination",
        category: "Aesthetics",
        channel: "Google Search",
        metrics: [
          { value: 82, suffix: "%", label: "cost-per-conversion reduced" },
          { value: 5.69, suffix: "%", decimals: 2, label: "CTR" },
          { value: 14.81, suffix: "%", decimals: 2, label: "conversion rate" },
        ],
        strategy:
          "High-intent keyword strategy + budget reallocation over a 2-week optimization window.",
        logo: null,
        shot: null,
      },
      {
        code: "GTA",
        title: "GTA Real Estate · Meta Lead Gen",
        category: "Real Estate",
        channel: "Meta",
        metrics: [
          { value: 1.77, prefix: "$", decimals: 2, label: "cost per lead" },
          { value: 605, label: "leads generated" },
        ],
        strategy: "Audience proxy targeting + structured creative testing.",
        logo: null,
        shot: {
          src: "/images/work/gta-leadgen.webp",
          width: 809,
          height: 200,
          alt: "Meta Ads Manager: 605 leads at $1.77 cost per lead",
        },
      },
      {
        code: "DHM",
        title: "Preconstruction · Quantity to Quality",
        category: "Real Estate",
        channel: "Meta",
        metrics: [
          { value: 2.57, prefix: "$", decimals: 2, label: "consistent CPL" },
          { value: 838, label: "leads generated" },
        ],
        strategy:
          "Funnel architecture built in two phases: quantity first, then quality.",
        logo: null,
        shot: {
          src: "/images/work/dream-homes.webp",
          width: 813,
          height: 202,
          alt: "Meta Ads Manager: 838 leads at $2.57 cost per lead",
        },
      },
      {
        code: "ARW",
        title: "Competitive Preconstruction Launch",
        category: "Real Estate",
        channel: "Meta",
        metrics: [
          { value: 8.19, prefix: "$", decimals: 2, label: "CPL in a saturated launch market" },
          { value: 244, label: "leads generated" },
        ],
        strategy:
          "Held acquisition costs steady against heavy competitor spend at launch.",
        logo: null,
        shot: {
          src: "/images/work/competitive-precon.webp",
          width: 1121,
          height: 289,
          alt: "Meta Ads Manager: 244 leads at $8.19 cost per lead",
        },
      },
      {
        code: "PHC",
        title: "Port Hope & Cobourg · Resale",
        category: "Real Estate",
        channel: "Meta",
        metrics: [
          { value: 2.95, prefix: "$", decimals: 2, label: "CPL in a thin market" },
        ],
        strategy: "Geo-tight targeting built for low-volume markets.",
        logo: null,
        shot: {
          src: "/images/work/porthope-resale.webp",
          width: 1056,
          height: 278,
          alt: "Meta Ads Manager: $2.95 cost per lead on resale campaigns",
        },
      },
    ] as CaseStudy[],
  },

  brands: {
    heading: "40+ brands · 15 industries · 5 countries",
    logos: [
      { name: "Orange Theory Fitness", logo: "/logos/orangetheory.svg" },
      { name: "RE/MAX", logo: "/logos/remax.svg" },
      { name: "BoomerangFX", logo: "/logos/boomerangfx.svg" },
      { name: "Du Monde Eyecare", logo: "/logos/dumonde.webp" },
      { name: "Times Group", logo: "/logos/timesgroup.svg" },
      { name: "Doritos", logo: "/logos/doritos.webp" },
      { name: "Melinda's", logo: "/logos/melindas.webp" },
      { name: "McAfee", logo: "/logos/mcafee.svg" },
    ],
  },

  capabilities: {
    heading: "What I Do",
    groups: [
      {
        title: "Paid Media",
        items: ["Google Ads", "Meta Ads", "Programmatic", "Retargeting"],
      },
      {
        title: "AI Automation",
        items: ["AI agents", "Chatbots", "n8n", "Make.com", "Zapier"],
      },
      {
        title: "Lead Gen & Sales",
        items: ["Demand gen", "Funnel architecture", "Offer strategy", "CRO"],
      },
      {
        title: "Web & Funnel Builds",
        items: ["Websites", "Landing pages", "E-commerce"],
      },
      {
        title: "CRM & Lifecycle",
        items: ["HubSpot", "Salesforce", "GoHighLevel"],
      },
      {
        title: "Analytics & Attribution",
        items: ["GA4", "Tag Manager", "UTM", "Meta Pixel", "Revenue attribution"],
      },
    ] as CapabilityGroup[],
  },

  experience: {
    heading: "Experience",
    entries: [
      {
        role: "Senior Specialist, Paid Advertising (Team Lead)",
        org: "BoomerangFX",
        dates: "Aug 2025 - Present",
        monogram: "BFX",
        logo: "/logos/boomerangfx.svg",
      },
      {
        role: "Paid Advertising (Social & Programmatic), Freelance Contract",
        org: "Orange Theory Fitness (H2O Digital)",
        dates: "Nov 2025 - Apr 2026",
        monogram: "OTF",
        logo: "/logos/orangetheory.svg",
      },
      {
        role: "Marketing Manager",
        org: "MMNovatech (RE/MAX Millennium & NovaCRM)",
        dates: "Jan 2025 - Aug 2025",
        monogram: "MMN",
        logo: "/logos/remax.svg",
      },
      {
        role: "Marketing & Sales Specialist",
        org: "McAfee",
        dates: "Jan 2024 - Jan 2025",
        monogram: "MCA",
        logo: "/logos/mcafee.svg",
      },
      {
        role: "Business Director",
        org: "Infivision Media",
        dates: "Jan 2021 - Jan 2024",
        monogram: "IVM",
        logo: null,
      },
      {
        role: "Founder & Growth Lead",
        org: "QuickMall.in",
        dates: "Feb 2020 - Jan 2021",
        monogram: "QM",
        logo: null,
      },
    ] as ExperienceEntry[],
  },

  certifications: [
    "Meta Ads",
    "Google Ads",
    "HubSpot",
    "Salesforce",
    "GoHighLevel",
    "Hootsuite",
    "Advanced Excel",
  ],

  contact: {
    heading: "Let's talk",
    tagline:
      "Have a pipeline problem or a project in mind? I take on a small number of client engagements: paid media, AI automation, funnels, and web builds.",
    email: "alisteral27@gmail.com",
    phone: "+1 (437) 955-5875",
    location: "Toronto, ON",
    linkedin: "#", // TODO: fill in LinkedIn profile URL
  },
} as const;

export type Site = typeof site;
