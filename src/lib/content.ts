// ---------------------------------------------------------------------------
// Central content file. Swap BRAND, CONTACT, and any [[PLACEHOLDER]] value
// before shipping. Nothing here is invented data — stats and quotes without
// a confirmed source were deliberately left out or marked TODO.
// ---------------------------------------------------------------------------

/**
 * Brand name shown across the site (nav wordmark, footer, meta title).
 * Resolved to "Lowzy" (confirmed against Kay's resume) but kept hidden
 * site-wide for now, per his call — flip showStudioName to true whenever
 * he wants it surfaced.
 */
export const BRAND = {
  studioName: "Lowzy",
  showStudioName: false,
};

// Canonical production domain — used for metadataBase, sitemap, robots,
// and the OG/share preview image. Swap this one line if the real domain
// ends up different from what was given.
export const SITE_URL = "https://kayodeoguntan.com";

export const PERSON = {
  name: "Kayode Oguntan",
  shortName: "Kay",
  role: "Full-stack developer & cloud engineer",
  location: "Lagos, Nigeria",
  positioning:
    "Cloud engineering is the newer chapter — currently deepening it at AltSchool.",
  // Standalone summary for <meta description> and share previews — the
  // bio paragraph on the page is written to be read in context, not alone.
  seoDescription:
    "Full-stack developer and cloud engineer building commerce and logistics software that has to hold up under real pressure.",
};

export const CONTACT = {
  email: "oguntankayode@gmail.com",
  phone: "+234 902 232 9828",
  github: "https://github.com/johnoguntan",
  resume: "[[/resume.pdf — drop your resume file in /public]]",
  linkedin: "https://www.linkedin.com/in/oguntan-kayode/", // omit the tab entirely if you don't want LinkedIn listed
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  oneLiner: string;
  detail: string;
  stack: string[];
  status: string;
  links: {
    demo?: string; // real URL or leave undefined to show a placeholder slot
    repo?: string;
  };
  proof?: string; // a real, attributable line — omit rather than invent one
  imagePlaceholder: string; // description of the screenshot to drop in
  image?: string; // real screenshot path in /public — takes over from imagePlaceholder when set
};

export const PROJECTS: Project[] = [
  {
    slug: "burti",
    name: "Burti",
    year: "2026",
    oneLiner:
      "Fan-subscription platform for Nigerian underground and alte artists.",
    detail:
      "Superfans pay ₦1,000 a month, artists keep 60%. Three artists are testing it in closed beta ahead of launch.",
    stack: ["Next.js 14", "Supabase", "Paystack", "Cloudflare R2"],
    status: "Closed beta, 3 artists testing",
    links: { demo: undefined, repo: undefined },
    proof: undefined,
    imagePlaceholder: "Product screenshot: artist page or subscriber checkout flow, 1600x1000",
    image: "/work/burti-cover.webp",
  },
  {
    slug: "allsenadro",
    name: "Allsenadro",
    year: "2026",
    oneLiner:
      "Feature-rich task manager, built as technical partner to a designer and product owner.",
    detail:
      "A 16-table Supabase schema with row-level security, two Zustand stores, iOS packaging via Capacitor, and calendar sync through Google Calendar OAuth and Apple EventKit and APNs.",
    stack: ["React", "Supabase", "Zustand", "Capacitor", "Google Calendar API"],
    status: "In development",
    links: { demo: undefined, repo: undefined },
    proof: undefined, // TODO: a line from Sam would do a lot of work here
    imagePlaceholder: "Screenshot: task board or calendar sync screen, 1600x1000",
  },
  {
    slug: "smartparcel",
    name: "SmartParcel checkout demo",
    year: "2026",
    oneLiner:
      "An unsolicited React checkout widget, built with the target company's real locker locations and brand colors.",
    detail:
      "Sent cold to the COO in June 2026. It led to an in-person meeting and a conversation about a mobile app.",
    stack: ["React", "TypeScript"],
    status: "Cold outreach, led to a meeting",
    links: { demo: undefined, repo: undefined },
    proof: undefined, // TODO: a line from Benjamin would do a lot of work here
    imagePlaceholder: "Screenshot: the checkout widget itself, 1600x1000",
    image: "/work/smartparcel-cover.webp",
  },
];

// Earlier-career WordPress client work, mostly built from scratch during
// the Lightbulb Concept / Techvault years (2019–2024). Shown as its own
// section on the Work page, separate from the full-stack builds above.
export const WORDPRESS_PROJECTS: Project[] = [
  {
    slug: "sahco",
    name: "SAHCO Plc.",
    year: "2019–2024",
    oneLiner:
      "Corporate site for Skyway Aviation Handling Company, Nigeria's leading airport ground-handling operator.",
    detail:
      "Built from scratch on WordPress — nine service categories (passenger and cargo handling, ramp operations, aviation security, an IATA-approved training academy), leadership messaging, certifications, and airline client logos.",
    stack: ["WordPress", "Elementor", "PHP"],
    status: "Live",
    links: { demo: "https://sahcoplc.com/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: SAHCO homepage or service portfolio, 1600x1000",
    image: "/work/sahco-cover.webp",
  },
  {
    slug: "custodian-plc",
    name: "Custodian Investment Plc",
    year: "2019–2024",
    oneLiner:
      "Corporate site for a Nigerian financial conglomerate spanning insurance, pensions, real estate, and asset management.",
    detail:
      "Built from scratch on WordPress — nine subsidiary business-division portals, investor relations and AGM content, and the group's social responsibility foundation.",
    stack: ["WordPress", "Elementor", "PHP"],
    status: "Live",
    links: { demo: "https://custodianplc.com.ng/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: Custodian homepage or business divisions grid, 1600x1000",
    image: "/work/custodian-plc-cover.webp",
  },
  {
    slug: "interstate-securities",
    name: "Interstate Securities Limited",
    year: "2019–2024",
    oneLiner:
      "Corporate site for a SEC-regulated Nigerian stockbroking and investment advisory firm.",
    detail:
      "Built from scratch on WordPress — service pages for corporate finance, brokerage, and portfolio advisory, plus a consultation request flow.",
    stack: ["WordPress", "Elementor", "PHP"],
    status: "Live",
    links: { demo: "https://interstatesecurities.com/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: Interstate Securities homepage or service cards, 1600x1000",
  },
  {
    slug: "mamahome",
    name: "MAMAHOME Appliances",
    year: "2019–2024",
    oneLiner: "E-commerce store for a Nigerian kitchen-appliance retailer.",
    detail:
      "Full WooCommerce build — product catalog and checkout in naira for kettles, cooktops, cookware, and blenders, with buying guides and brand-partner certifications.",
    stack: ["WordPress", "WooCommerce", "Elementor"],
    status: "Live",
    links: { demo: "https://mamahome.com.ng/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: MAMAHOME product catalog or checkout, 1600x1000",
    image: "/work/mamahome-cover.webp",
  },
  {
    slug: "osoa-foundation",
    name: "OSOAFOUNDATION",
    year: "2019–2024",
    oneLiner:
      "Site for a Lagos-based nonprofit foundation working in education, poverty alleviation, and community health.",
    detail:
      "Built from scratch on WordPress — impact statistics, project galleries, leadership and volunteer profiles, and donation/volunteer calls-to-action.",
    stack: ["WordPress", "Elementor", "PHP"],
    status: "Live",
    links: { demo: "https://osoafoundation.com.ng/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: OSOAFOUNDATION homepage or impact section, 1600x1000",
  },
  {
    slug: "black-earth-organics",
    name: "Black Earth Organics",
    year: "2019–2024",
    oneLiner:
      "Site for a Lagos-based organic waste management and composting company.",
    detail:
      "Built from scratch on WordPress — service pages for waste collection, composting, organic fertilizer, and sustainability consultancy.",
    stack: ["WordPress", "Elementor", "PHP"],
    status: "Live",
    links: { demo: "https://blackearthorganicsco.com/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: Black Earth Organics homepage or service grid, 1600x1000",
    image: "/work/black-earth-organics-cover.webp",
  },
  {
    slug: "happy-snout",
    name: "The Happy Snout",
    year: "2019–2024",
    oneLiner:
      "A dog culture and lifestyle content platform, built as a curated media hub rather than a store.",
    detail:
      "Built from scratch on WordPress with custom post types and Jet plugins, and extensive custom coding beyond what the page builder offered — the client needed to manage and publish content herself, so the CMS was engineered around that, not just the front end.",
    stack: ["WordPress", "Custom Post Types", "Jet plugins", "PHP"],
    status: "Live",
    links: { demo: "https://thehappysnout.com/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: The Happy Snout homepage or content discovery grid, 1600x1000",
    image: "/work/happy-snout-cover.webp",
  },
];

export const STACK = {
  Frontend: ["TypeScript", "React", "Next.js 14", "tRPC", "Tailwind", "Zustand"],
  "Backend & data": ["Supabase", "PostgreSQL", "Prisma", "Bun"],
  "Cloud & DevOps": ["AWS (EC2, ALB, Security Groups)", "Terraform", "Docker", "Ansible", "CI/CD", "Vercel", "Git"],
  "Product & integrations": ["Paystack", "Stripe", "Google OAuth", "Capacitor"],
  "Earlier career": ["WordPress", "WooCommerce", "Elementor", "PHP", "jQuery", "SEO & performance"],
};

export const NOW = [
  "Interviewing, and open to full-stack or cloud engineering roles.",
  "Finishing the Cloud Engineering Diploma at AltSchool Nigeria (through November 2026).",
  "Pushing Burti toward its next cohort of artists.",
  "Deep in Lagos nightlife and the entertainment scene — it's where Burti came from, and eventually where I want to end up: running my own label.",
];

export const EMPLOYMENT = [
  {
    role: "Founder & Full-Stack Developer",
    org: "Lowzy",
    period: "Jan 2026 to Present",
  },
  {
    role: "WordPress Developer",
    org: "Lightbulb Concept",
    period: "Sep 2022 to Present",
    note: "Led redevelopment and optimization of a high-traffic e-commerce platform, managed the team's Zoho tooling.",
  },
  {
    role: "Web Developer",
    org: "Techvault, Ikeja",
    period: "Nov 2019 to Apr 2024",
    note: "Front-end development plus security work: vulnerability monitoring, patching, cross-client work.",
  },
  {
    role: "Freelance WordPress Developer",
    org: "Independent",
    period: "Mar 2018 to Present",
  },
];

export const EDUCATION = [
  { name: "Cloud Engineering Diploma", org: "AltSchool Nigeria", period: "Nov 2025 to Nov 2026 (in progress)" },
  { name: "Web Development Diploma", org: "Techvault Academy", period: "Nov 2018 to Mar 2021" },
  { name: "WordPress Developer Certification", org: "Techvault Academy", period: "Jun 2019" },
];
