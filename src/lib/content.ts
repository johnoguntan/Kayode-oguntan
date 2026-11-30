// ---------------------------------------------------------------------------
// Central content file — the only place copy and facts live.
//
// House rule: nothing here is invented. Every stat, date, status and skill
// traces back to Kay's CV (public/resume.pdf) or something he stated
// directly. Anything not yet written is left `undefined` and simply doesn't
// render — never padded with placeholder copy.
// ---------------------------------------------------------------------------

/**
 * Studio name. Kept hidden site-wide for now — flip showStudioName to true
 * to surface it next to the name in the nav.
 */
export const BRAND = {
  studioName: "Akrivos",
  showStudioName: false,
};

// Canonical production domain — metadataBase, sitemap, robots, OG image.
export const SITE_URL = "https://kayodeoguntan.com";

/** First paid build (freelance, March 2018). Years of experience are computed from this, so the number never goes stale. */
export const CAREER_START = new Date("2018-03-01");

export function yearsOfExperience(now = new Date()): number {
  const ms = now.getTime() - CAREER_START.getTime();
  return Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000));
}

export const PERSON = {
  name: "Kayode Oguntan",
  shortName: "Kay",
  role: "Senior Software Engineer",
  disciplines: ["Full-stack", "Cloud", "DevOps"],
  location: "Lagos, Nigeria",
  seoTitle: "Kayode Oguntan | Full-Stack Developer & Cloud Engineer, Lagos",
  seoDescription:
    "Kayode Oguntan: full-stack developer and cloud engineer in Lagos, Nigeria. Web, iOS and macOS products, and the AWS and Azure cloud they run on.",
};

/**
 * Availability, said plainly and near the top. WAT is UTC+1, so a 9–6 day
 * here matches UK/Europe and overlaps the US East Coast afternoon.
 */
export const AVAILABILITY = {
  open: true,
  headline: "Available for remote roles",
  types: ["Full-time remote", "Contract", "Freelance builds"],
  timezone: "Lagos · WAT (UTC+1)",
  overlap: "Full overlap with UK & Europe · afternoons with US East",
};

export const CONTACT = {
  // Calendly / Cal.com link. Leave undefined and "Book a call" doesn't render.
  booking: undefined as string | undefined,
  email: "hikay@kayodeoguntan.com",
  phone: "+234 902 232 9828",
  github: "https://github.com/johnoguntan",
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/oguntan-kayode/",
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  oneLiner: string;
  detail: string;
  stack: string[];
  status: string;
  /** Short role label for lists, e.g. "Founder & sole engineer". */
  role?: string;
  links: {
    demo?: string;
    repo?: string;
  };
  proof?: string; // a real, attributable quote — omit rather than invent one
  imagePlaceholder: string;
  image?: string; // real screenshot in /public
  /** Extra screenshots for the case-study page, each with a one-line caption. */
  gallery?: { src: string; alt: string; caption: string }[];
  /** Infrastructure projects: the topology, drawn as a flow instead of a screenshot. */
  diagram?: { label: string; sub?: string; hub?: boolean }[];
  /**
   * Case-study page at /work/[slug]. Each section only renders when it's
   * filled in. Structure: problem → role → built → hard part → result.
   */
  caseStudy?: {
    timeline?: string;
    problem?: string;
    role?: string;
    built?: string[];
    hardPart?: string;
    /** Optional flow drawn in the "hard part" panel (e.g. Burti's media gate). */
    flow?: { label: string; sub?: string; hub?: boolean }[];
    /** Choices made and why — the part of a case study that reads as senior. */
    decisions?: { choice: string; why: string }[];
    result?: string;
  };
};

/**
 * Products — designed and built end to end, or as technical partner.
 * Every line below was checked against the project's own code (Nov 2026)
 * or stated by Kay.
 */
export const PROJECTS: Project[] = [
  {
    slug: "burti",
    name: "Burti",
    year: "2026",
    oneLiner: "A fan-subscription platform for Nigerian artists, where fans pay monthly for the music that never gets released.",
    detail:
      "Web, native iOS and Android. Private media, Paystack split payouts straight to each artist, and monthly renewals with reminders and a grace period.",
    stack: ["React 19", "TypeScript", "Express", "Supabase", "Paystack", "Cloudflare R2", "SwiftUI"],
    status: "Live",
    role: "Founder & sole engineer",
    links: { demo: "https://burti.app", repo: undefined },
    imagePlaceholder: "Artist page or subscriber checkout flow, 1600x1000",
    image: "/work/burti-home.webp",
    caseStudy: {
      timeline: "Jan 2026 – present",
      problem:
        "New Nigerian artists often can't afford to record, shoot content, or even live. Streaming pays them almost nothing, and there was no other way to earn from a fanbase. Meanwhile, real fans wanted to pay: to see how the music gets made, hear what never gets released, and back the artist directly.",
      role: "Founder and sole engineer: product, brand system, backend, payments and the apps.",
      built: [
        "A private media bucket: every play checks a signed media token and an active subscription, then hands out a link that expires in an hour",
        "Paystack checkout with split payouts to each artist's own subaccount, so the platform never holds artists' money",
        "Tamper-proof payments: the checkout amount is signed, webhooks are verified, and each payment can only ever count once",
        "Monthly renewals with an early-renewal window, a grace period, and staged reminders sent by a daily scheduled job",
        "Server-side audio and video transcoding for artist uploads",
        "A React web app, a native SwiftUI iOS app and an Android app, with push notifications on both platforms and email through Resend",
        "A custom brand system for the product, from logo to app",
      ],
      flow: [
        { label: "Fan taps play", sub: "web · iOS · Android" },
        { label: "Media gate", sub: "signed token + active sub", hub: true },
        { label: "Signed link", sub: "dies in 1 hour" },
        { label: "Private bucket", sub: "Cloudflare R2" },
      ],
      hardPart:
        "Stopping paid drops from leaking. Public file links can be shared forever, so the bucket is private and every request goes through a gate that checks who you are and whether your subscription is active before issuing a link that dies within the hour. Uploads are pinned to the artist's own folder and file types are checked, so nobody can write where they shouldn't.",
      decisions: [
        {
          choice: "Supabase for the database, sign-in and access rules",
          why: "Flexible, free to start, and one service instead of several to run. The right trade for a solo founder with no budget.",
        },
        {
          choice: "Cloudflare R2 for media storage",
          why: "Free to start and quick to set up, behind signed links so paid content stays private.",
        },
        {
          choice: "Paystack, with split payments",
          why: "I already had a fully verified account, so payments could go live immediately, and subaccounts settle each artist's share to their bank directly.",
        },
      ],
      result: "Live at burti.app on web, iOS and Android.",
    },
  },
  {
    slug: "pagewrit",
    name: "Pagewrit",
    year: "2026",
    oneLiner: "A native macOS library that finds the documents on your Mac and opens any of them in one place.",
    detail:
      "EPUB, PDF, comics, Word, PowerPoint, Markdown and more, with search inside books, highlights, bookmarks and reading themes. Built for a client and shipped as a notarised Mac app.",
    stack: ["Swift", "SwiftUI", "SwiftData", "PDFKit", "Vision"],
    status: "Client release",
    role: "Sole engineer, client project",
    links: { demo: undefined, repo: undefined },
    imagePlaceholder: "Library grid or the reader, 1600x1000",
    image: "/work/pagewrit-library.webp",
    gallery: [
      {
        src: "/work/pagewrit-cover.webp",
        alt: "Pagewrit presenting a PowerPoint deck, with slide thumbnails and a notes panel",
        caption: "PowerPoint decks open in the same library and present full-screen, with speaker notes.",
      },
      {
        src: "/work/pagewrit-duplicates.webp",
        alt: "Pagewrit's duplicates view, grouping four copies of one document and marking the best copy",
        caption: "Duplicates are found by a fingerprint of each file's contents; Pagewrit suggests the best copy to keep.",
      },
      {
        src: "/work/pagewrit-documents.webp",
        alt: "Pagewrit's Documents and Slides grid showing Markdown files rendered as covers",
        caption: "Markdown, text, Word and slides sit in the same library as books, each with a generated cover.",
      },
    ],
    caseStudy: {
      timeline: "Aug – Nov 2026",
      role: "Sole engineer for a client, from the first folder scanner to a signed, notarised 1.0.",
      built: [
        "A scanner that finds documents across Documents, Desktop, Downloads and any folder you add",
        "Readers for EPUB, PDF, comic archives (CBZ), Word, PowerPoint, Markdown and HTML, with in-book search, highlights, bookmarks and reading themes",
        "A classifier that scores every file for how likely it is to be a book, adds the clear ones and sends the unsure ones to a review queue",
        "Duplicate detection by a fingerprint of each file's contents (SHA-256), which also lets review decisions survive rescans",
        "A slide viewer that presents PowerPoint decks full-screen, with speaker notes",
        "Text recognition for scanned pages with Apple's Vision framework",
        "A library stored with SwiftData, with a configurable location that can sit in iCloud Drive or Google Drive",
        "Hardened Runtime and notarisation for distribution outside the App Store",
        "First-run onboarding, a VoiceOver accessibility pass, a privacy policy and a unit-test target",
      ],
      problem:
        "My client wanted one app that gathers every book on her laptop into one place, opens any format, and does everything that format allows.",
      hardPart:
        "Telling books apart from everything else. Her laptop was full of PDFs that weren't books: CVs, invoices, pitch decks. Pagewrit scores every PDF from 0 to 1 using five cheap signals (page count, filename, how dense the text is on the first pages, file size per page, and whether it has a table of contents). Above 0.7 it joins the library; between 0.3 and 0.7 it waits in a Needs Review tray; below that it's skipped. Her answers are remembered by a fingerprint of each file, so a rescan never asks twice.",
      decisions: [
        {
          choice: "Simple signals instead of machine learning",
          why: "Fast, explainable and fully on-device, so nothing from her laptop ever leaves it.",
        },
        {
          choice: "A review tray for the unsure middle",
          why: "Clear books and clear junk are handled automatically; only genuinely ambiguous files ask for a decision.",
        },
      ],
      result: undefined, // TODO(Kay)
    },
  },
  {
    slug: "alessandro",
    name: "Alessandro",
    year: "2026",
    oneLiner: "A personal-assistant to-do app for a client: type a task the way you'd say it, and it plans and reminds you.",
    detail:
      "Plain-language task entry parsed by AI, push reminders scheduled by the database, and local-first storage that syncs to the cloud.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "OpenAI", "Web Push"],
    status: "Client project",
    role: "Technical partner, full-stack lead",
    links: { demo: undefined, repo: undefined },
    imagePlaceholder: "Planner or task entry screen, 1600x1000",
    caseStudy: {
      timeline: "Mar – Jun 2026",
      problem:
        "Most to-do apps are lists you have to manage. The client wanted a personal assistant that works with you, with a bit of emotion in it.",
      role: "Technical partner to the client's designer and product owner: the logic and the design, for very personal work.",
      built: [
        "Plain-language task entry: AI (gpt-4o-mini) turns a sentence into a structured task with dates and times",
        "A 10-table Supabase schema with row-level security on every user table",
        "Push reminders: a database job runs every minute, dispatches what's due, and retries failed sends",
        "Local-first storage that syncs to the cloud, so the app responds instantly and still backs up",
        "An installable web app (PWA) with per-user notification settings",
      ],
      hardPart:
        "Natural language. People type tasks the way they talk: \"call John in 10 min\", \"gym tomorrow 6am\". A model alone was slow on the common cases and could read \"10 min\" as 10:00. So the parser became a hybrid: relative times and explicit shortcuts are parsed instantly in code, everything else goes to the model with the user's timezone, and a heuristic parser takes over if the model call fails.",
      decisions: [
        {
          choice: "Deterministic fast paths before the model",
          why: "The most common phrasings never touch the AI, so adding a task feels instant and costs nothing.",
        },
        {
          choice: "The model at temperature 0, with the user's timezone",
          why: "The same sentence always gives the same task, and \"tomorrow\" means tomorrow where the user actually is.",
        },
        {
          choice: "Sign-in required and input capped",
          why: "The parsing route spends AI credits, so it can't be called anonymously and long inputs are cut off.",
        },
      ],
      result: undefined, // TODO(Kay)
    },
  },
  {
    slug: "smartparcel",
    name: "SmartParcel checkout",
    year: "2026",
    oneLiner: "An unsolicited locker checkout for a logistics startup. Built in a day, and it turned into real work.",
    detail:
      "A drop-in checkout that finds the nearest parcel locker, reserves a compartment and confirms it. Built on the company's real locker locations and brand colours.",
    stack: ["Next.js 14", "TypeScript", "Leaflet"],
    status: "Led to a follow-on project",
    role: "Solo build",
    links: { demo: "https://smart-parcel-checkout.vercel.app", repo: undefined },
    imagePlaceholder: "The checkout widget itself, 1600x1000",
    image: "/work/smartparcel-delivery.webp",
    gallery: [
      {
        src: "/work/smartparcel-locker.webp",
        alt: "SmartParcel checkout listing nearby Lagos lockers by distance, with a map",
        caption: "Lockers sorted by real distance from the customer, with live free-compartment counts and a map.",
      },
      {
        src: "/work/smartparcel-hold.webp",
        alt: "Choosing a locker size, with a compartment held for 14:43",
        caption: "Picking a size holds a compartment for 15 minutes; the hold releases itself if it isn't confirmed.",
      },
      {
        src: "/work/smartparcel-confirmed.webp",
        alt: "Locker reserved, with a collection PIN and QR code",
        caption: "Confirmed: a collection PIN and QR code. The rider only ever sees the locker, never the customer's home address.",
      },
    ],
    caseStudy: {
      timeline: "June 2026 · built in one day",
      problem:
        "SmartParcel's lockers had no easy way to plug into the small businesses and platforms that would actually use them.",
      role: "Solo: built and sent unprompted, as cold outreach to the COO.",
      built: [
        "A checkout that sorts lockers by real distance from the customer and shows them on a map",
        "A hold-then-confirm flow by parcel size: a compartment is held for 15 minutes and released automatically if the customer doesn't confirm",
        "A collection PIN and QR code at the end, so the customer collects on their own schedule",
        "A reference front end on a mock of SmartParcel's API, built so the real API can swap in without touching the UI",
        "Built on SmartParcel's real locker locations and brand colours, responsive down to mobile",
      ],
      hardPart: undefined, // TODO(Kay)
      result: "The COO asked me to move forward with it, then brought me onto a confidential project.",
    },
  },
  {
    slug: "wavestar",
    name: "Wave$tar artist site",
    year: "2026",
    oneLiner: "Artist site with a custom brand system, video hero, discography and tour dates.",
    detail: "A full Next.js 14 App Router build, March to April 2026.",
    stack: ["Next.js 14", "TypeScript"],
    status: "Client build",
    role: "Solo build",
    links: { demo: undefined, repo: undefined }, // TODO(Kay): live URL
    imagePlaceholder: "Homepage with video hero, 1600x1000",
  },
];

/** Infrastructure work — checked against the Terraform and the capstone notes. */
export const CLOUD_PROJECTS: Project[] = [
  {
    slug: "aws-terraform-deployment",
    name: "A production-style AWS network, in Terraform",
    year: "2026",
    oneLiner:
      "A Go backend on AWS behind a load balancer: private subnets across two availability zones, a bastion host, and a dedicated database server, all defined as code.",
    detail:
      "Cloud course assessment, June 2026: VPC, subnets, NAT gateway, bastion, Application Load Balancer, three EC2 instances and chained security groups in Terraform; the Go service containerised with Docker.",
    stack: ["AWS", "Terraform", "Docker", "Go", "MongoDB"],
    status: "Deployed",
    role: "Infrastructure & deployment",
    links: { demo: undefined, repo: "https://github.com/johnoguntan/backend-deployment-assessment" },
    imagePlaceholder: "",
    diagram: [
      { label: "Load balancer", sub: "public subnets · 2 AZs" },
      { label: "Go backend", sub: "private subnet · Docker", hub: true },
      { label: "MongoDB", sub: "private subnet" },
    ],
    caseStudy: {
      timeline: "June 2026",
      problem:
        "A cloud course assessment: put a Go backend and its MongoDB database on AWS, provisioned entirely with Terraform and served through an Application Load Balancer.",
      role: "Solo: network design, Terraform, containerisation and deployment.",
      built: [
        "A VPC with public and private subnets across two availability zones, and a NAT gateway so private servers can reach the internet without being reachable from it",
        "An Application Load Balancer in the public subnets, health-checking the backend",
        "The Go backend in Docker on a private server, and MongoDB on its own private server",
        "A bastion host as the only way in: SSH to the private servers goes through it",
        "Security groups chained so only the load balancer reaches the backend, and only the backend reaches the database",
        "A runbook covering the whole deployment, from a dry run to the live health check",
      ],
      decisions: [
        {
          choice: "MongoDB as a single-node replica set",
          why: "The app deletes users inside a transaction, and MongoDB only supports transactions on a replica set. A plain standalone would pass the health check and then fail on that path.",
        },
        {
          choice: "No public access to the app or database servers",
          why: "Everything sits in private subnets; traffic arrives through the load balancer and admin access through the bastion.",
        },
      ],
      hardPart: undefined, // TODO(Kay)
      result: "Deployed on AWS and health-checked through the load balancer.",
    },
  },
  {
    slug: "azure-hub-and-spoke",
    name: "Hub-and-spoke networking on Azure",
    year: "2026",
    oneLiner:
      "Cloud engineering capstone: two isolated VNets connected through an Azure Virtual WAN hub, the Azure equivalent of an AWS Transit Gateway.",
    detail:
      "AltSchool capstone, Project 3 (VPC connectivity with Transit Gateway). VNet peering and cross-VNet connectivity tests, then a Virtual WAN (Standard) with a Virtual Hub connecting both networks.",
    stack: ["Azure", "Terraform", "Azure CLI", "Virtual WAN", "VNet peering"],
    status: "Presented",
    role: "Solo capstone",
    links: { demo: undefined, repo: undefined },
    imagePlaceholder: "",
    diagram: [
      { label: "VNet A", sub: "spoke" },
      { label: "Virtual Hub", sub: "Virtual WAN · Standard", hub: true },
      { label: "VNet B", sub: "spoke" },
    ],
    caseStudy: {
      timeline: "Sep – Oct 2026",
      problem:
        "AltSchool's Project 3 brief: VPC connectivity with a Transit Gateway: separate networks connected through a central hub.",
      role: "Solo. I chose the individual capstone over a group project.",
      built: [
        "A second VNet, VNet peering, and cross-VNet connectivity tests (Checkpoint 2)",
        "Azure Virtual WAN (Standard SKU) with a Virtual Hub connecting both VNets, the Transit Gateway equivalent (Checkpoint 3)",
        "The infrastructure written as a Terraform blueprint, with the last pieces done live through the Azure CLI under deadline",
        "Connectivity proven in both directions, not just configured and assumed",
        "Final demo with a routing write-up, cost note and retrospective",
      ],
      hardPart:
        "The brief was written for AWS, and the AWS account was blocked. GCP was next, and stalled on card verification and then a fraud review. With the instructor's approval I re-platformed onto Azure and mapped the design across: Transit Gateway became Virtual WAN plus a Virtual Hub. The blueprint stayed in Terraform; the rush work at the end went through the Azure CLI so the deadline held.",
      result: "Completed and presented on 30 October 2026, for $137.15 of cloud spend.",
    },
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
      "Nine service categories (passenger and cargo handling, ramp operations, aviation security, an IATA-approved training academy) plus leadership messaging, certifications, and airline client logos, all engineered from scratch on WordPress rather than assembled from a template.",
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
      "Nine subsidiary business divisions, each with its own portal, sitting under one investor-relations and AGM content structure, plus the group's social responsibility foundation. A custom WordPress build, not a page-builder template stretched to fit a conglomerate.",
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
      "Service pages for corporate finance, brokerage, and portfolio advisory, built from scratch on WordPress, with a consultation request flow doing the actual job of turning a visitor into a lead rather than just describing the firm.",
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
      "A full WooCommerce build: product catalog and checkout in naira for kettles, cooktops, cookware, and blenders, with buying guides and brand-partner certifications doing the trust-building work a generic product page can't.",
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
      "Impact statistics, project galleries, leadership and volunteer profiles, and donation and volunteer calls-to-action, built to make the case for giving, not just document that the foundation exists.",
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
      "Service pages for waste collection, composting, organic fertilizer, and sustainability consultancy. A from-scratch WordPress build for a business selling a service most of its customers had never had to think about buying before.",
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
      "Built from scratch on WordPress with custom post types and Jet plugins, and extensive custom coding beyond what the page builder offered. The client needed to manage and publish content herself, so the CMS was engineered around that, not just the front end.",
    stack: ["WordPress", "Custom Post Types", "Jet plugins", "PHP"],
    status: "Live",
    links: { demo: "https://thehappysnout.com/", repo: undefined },
    proof: undefined,
    imagePlaceholder: "Screenshot: The Happy Snout homepage or content discovery grid, 1600x1000",
    image: "/work/happy-snout-cover.webp",
  },
];

/**
 * The stack as layers of one system rather than a pile of logos — and
 * each layer names the shipped work that proves it.
 */
export const ARCHITECTURE: {
  layer: string;
  summary: string;
  tools: string[];
  proof: { label: string; href: string }[];
}[] = [
  {
    layer: "Interface",
    summary: "Web, iOS and macOS front ends",
    tools: ["TypeScript", "React", "Next.js", "Vite", "Tailwind", "Zustand", "Swift", "SwiftUI", "Capacitor", "PWAs"],
    proof: [
      { label: "Burti", href: "/work/burti" },
      { label: "Pagewrit", href: "/work/pagewrit" },
    ],
  },
  {
    layer: "Application",
    summary: "APIs, payments and integrations",
    tools: ["Node & Express", "Next.js route handlers", "Go", "Paystack", "OpenAI", "Push (APNs, FCM, Web Push)", "Resend", "Sign in with Apple & Google"],
    proof: [
      { label: "Burti", href: "/work/burti" },
      { label: "Alessandro", href: "/work/alessandro" },
    ],
  },
  {
    layer: "Data",
    summary: "Schemas, access control, storage",
    tools: ["PostgreSQL", "Supabase (row-level security)", "MongoDB", "SwiftData", "Cloudflare R2 (signed URLs)"],
    proof: [
      { label: "Burti", href: "/work/burti" },
      { label: "Alessandro", href: "/work/alessandro" },
    ],
  },
  {
    layer: "Infrastructure",
    summary: "Networks and compute, as code",
    tools: ["AWS (VPC, subnets, NAT, ALB, EC2, security groups)", "Azure (VNet, Virtual WAN)", "Terraform", "Ansible"],
    proof: [
      { label: "AWS + Terraform", href: "/work/aws-terraform-deployment" },
      { label: "Azure hub-and-spoke", href: "/work/azure-hub-and-spoke" },
    ],
  },
  {
    layer: "Delivery & operations",
    summary: "Shipping it and keeping it safe",
    tools: ["Docker & Compose", "Scheduled jobs (pg_cron)", "Git", "Vercel", "macOS notarisation", "Security patching & vulnerability monitoring"],
    proof: [
      { label: "AWS + Terraform", href: "/work/aws-terraform-deployment" },
      { label: "Pagewrit", href: "/work/pagewrit" },
    ],
  },
];

/** Earlier-career tools, listed separately so they don't dilute the current stack. */
export const EARLIER_STACK = ["WordPress", "WooCommerce", "Elementor", "PHP", "jQuery", "SEO & performance"];

/** Dated explicitly, so a stale line reads as dated rather than wrong. */
export const NOW_UPDATED = "November 2026";
export const NOW = [
  "Open to remote senior full-stack and cloud roles, contracts, and well-scoped freelance builds.",
  "Building Burti, live on web, iOS and Android.",
  "Just shipped Pagewrit, a native Mac app for a client, and presented the AltSchool cloud capstone.",
];

export const EMPLOYMENT: {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  points: string[];
}[] = [
  {
    role: "Founder & Full-Stack Developer",
    org: "Akrivos",
    period: "Jan 2026 – Present",
    points: [
      "Designed and built Burti end to end: web, native iOS and Android, Paystack split payouts and a private media pipeline.",
      "Technical partner on Alessandro for a client: AI task entry, database-scheduled push reminders and cloud sync.",
      "Shipped Pagewrit, a notarised native macOS app, as sole engineer for a client.",
    ],
  },
  {
    role: "WordPress Developer",
    org: "Lightbulb Concept",
    period: "Sep 2022 – Present",
    points: [
      "Led the redevelopment and optimisation of a high-traffic e-commerce platform.",
      "Provisioned and ran the team's Zoho business tooling: setup, configuration and ongoing support.",
    ],
  },
  {
    role: "Web Developer",
    org: "Techvault, Ikeja",
    orgUrl: "https://techvaults.com/",
    period: "Nov 2019 – Apr 2024",
    points: [
      "Led front-end development and security across client projects, close to 80 builds over those years.",
      "Ran continuous security maintenance: patching, monitoring and vulnerability reporting for client systems.",
      "Wrote internal documentation and client walkthroughs that reduced support load.",
    ],
  },
  {
    role: "Freelance WordPress Developer",
    org: "Independent",
    period: "Mar 2018 – Present",
    points: ["End-to-end builds for international clients, from consultation through post-launch support."],
  },
];

export const EDUCATION = [
  {
    name: "Cloud Engineering Diploma",
    org: "AltSchool Nigeria",
    period: "Nov 2025 – Nov 2026",
    note: "Capstone: hub-and-spoke networking on Azure Virtual WAN.",
  },
  { name: "Web Development Diploma", org: "Techvault Academy", period: "Nov 2018 – Mar 2021" },
  { name: "WordPress Developer Certification", org: "Techvault Academy", period: "Jun 2019" },
];

/** What a client or employer is actually hiring for — each tied to work that proves it. */
export const SERVICES: { title: string; body: string; proof: { label: string; href: string }[] }[] = [
  {
    title: "Product engineering",
    body: "Web, iOS and macOS products owned end to end, from schema and access rules to the screens people use.",
    proof: [
      { label: "Burti", href: "/work/burti" },
      { label: "Pagewrit", href: "/work/pagewrit" },
      { label: "Alessandro", href: "/work/alessandro" },
    ],
  },
  {
    title: "Payments & integrations",
    body: "Paystack checkout with split payouts and renewals for Nigerian and African markets, AI features, push notifications and email.",
    proof: [
      { label: "Burti", href: "/work/burti" },
      { label: "SmartParcel", href: "/work/smartparcel" },
    ],
  },
  {
    title: "Cloud infrastructure & DevOps",
    body: "AWS and Azure networks defined in Terraform (private subnets, load balancers, bastions and hub-and-spoke routing), with containerised services.",
    proof: [
      { label: "AWS + Terraform", href: "/work/aws-terraform-deployment" },
      { label: "Azure Virtual WAN", href: "/work/azure-hub-and-spoke" },
    ],
  },
  {
    title: "WordPress & WooCommerce",
    body: "Business sites and stores built from scratch since 2018, plus securing, fixing and speeding up the ones already live.",
    proof: [
      { label: "SAHCO", href: "/work#client-web" },
      { label: "MAMAHOME", href: "/work#client-web" },
    ],
  },
];

/** Every project with a case-study page, in reading order. */
export const CASE_STUDIES: Project[] = [...PROJECTS, ...CLOUD_PROJECTS].filter((p) => p.caseStudy);

/**
 * Writing. Empty until the first article exists: the /writing pages, the nav
 * link and the sitemap entries all appear automatically once this has an entry.
 * Each article is plain data (no CMS): sections of paragraphs, optional code.
 */
export type Article = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string; // ~155 characters: used as the search description
  tags: string[];
  /** Case study this article grew out of, e.g. "burti". */
  project?: string;
  sections: { heading?: string; paragraphs: string[]; code?: { lang: string; text: string } }[];
};

export const ARTICLES: Article[] = [];
