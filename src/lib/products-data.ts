export interface ProductDetail {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  liveLink?: string;
  overview: string;
  problemText: string;
  problem: string[];
  solutionText: string;
  solution: string[];
  features: { title: string; description: string }[];
  metrics: { label: string; value: string }[];
  techStack: string[];
}

export const allProducts: ProductDetail[] = [
  {
    slug: "plotcrm",
    name: "PlotCRM",
    badge: "LAND & PLOT SALES OS",
    tagline: "Enterprise Real Estate Inventory & Plot Layout Platform",
    liveLink: "https://plotcrm.sydinnovations.com",
    overview:
      "PlotCRM is a specialized real estate management platform designed to automate the entire lifecycle of plot sales and land project management. Built to handle massive land development projects with thousands of plots per project, it replaces fragmented manual processes with a unified, high-performance system for developers, sales agents, and buyers.",
    problemText:
      "Managing thousands of individual plots across multiple projects using spreadsheets was leading to massive data silos, double-bookings, and lost revenue.",
    problem: [
      "Manual tracking of thousands of plots leading to double-bookings",
      "Zero real-time visibility for sales agents on plot availability",
      "Fragmented commission tracking for multi-tier agent networks",
      "Inefficient payment collection and EMI management",
    ],
    solutionText:
      "We architected an interactive SVG mapping engine that syncs directly with a centralized financial ledger and multi-tier agent commission calculation engine.",
    solution: [
      "Interactive SVG-based plot maps with real-time status synchronization",
      "Automated multi-tier commission engine for Business Promoters",
      "Unified financial ledger for EMI and payment tracking",
      "Digital KYC and document approval workflows",
    ],
    features: [
      { title: "Visual Inventory Map", description: "Real-time plot status locking (Available, Booked, On-Hold) with interactive layout maps." },
      { title: "Commission Engine", description: "Dynamic commission slabs based on agent performance and multi-tier hierarchy." },
      { title: "Financial Ledger", description: "Automated EMI scheduling and overdue alerts for all customer accounts." },
      { title: "Digital KYC", description: "Secure document management with audit trails and admin approval workflows." },
    ],
    metrics: [
      { label: "Inventory Errors", value: "99% Reduction" },
      { label: "Booking Speed", value: "3x Faster" },
      { label: "Admin Workload", value: "80% Saved" },
      { label: "Plots Managed", value: "12,450+" },
    ],
    techStack: ["Next.js 16", "PostgreSQL", "SVG Interactive Engine", "Node.js", "Drizzle ORM"],
  },
  {
    slug: "travelcrm-pro",
    name: "TravelCRM Pro / TraviDesk",
    badge: "TRAVEL OPERATIONS OS",
    tagline: "End-to-End Travel Agency Operating System",
    liveLink: "https://travelcrm.sydinnovations.com/",
    overview:
      "TravelCRM Pro is a purpose-built operating system for travel agencies, replacing the chaos of WhatsApp threads, Excel sheets, and scattered supplier emails with a single, intelligent platform. It handles the full agency workflow: lead capture, package building, itinerary generation, supplier payments, and customer follow-ups — all automated and tracked in real time.",
    problemText:
      "Travel agencies were losing bookings daily due to slow follow-ups, manually typed itineraries, and zero visibility into supplier payment deadlines.",
    problem: [
      "Leads captured on WhatsApp went cold because there was no follow-up system",
      "Building a single itinerary took 2–3 hours of manual copy-paste work",
      "No visibility into supplier payment deadlines — causing last-minute booking failures",
      "Customer travel documents and preferences were scattered across email threads",
    ],
    solutionText:
      "We replaced fragmented tools with a single workflow engine: leads flow in, get assigned, packages get built, itineraries get generated with one click, and payments get tracked automatically.",
    solution: [
      "Unified lead pipeline with status tracking and automated follow-up reminders",
      "One-click professional itinerary builder with PDF export in agency branding",
      "Supplier payment calendar with automated deadline alerts",
      "Centralized customer profiles with travel history and document storage",
    ],
    features: [
      { title: "Lead Pipeline", description: "Five-stage pipeline (New → Contacted → Quoted → Booked → Completed) with auto-reminders." },
      { title: "Itinerary Builder", description: "Drag-and-drop day planner with hotel, transport, and activity blocks. Export to branded PDF in one click." },
      { title: "Supplier Hub", description: "Track every hotel, airline, and operator — pricing, payment terms, and balances in one view." },
      { title: "Payment Tracker", description: "Visual calendar of all upcoming supplier payments with due dates and alert status." },
    ],
    metrics: [
      { label: "Itinerary Build Time", value: "90% Faster" },
      { label: "Lead Response", value: "2x Higher" },
      { label: "Missed Payments", value: "Zero" },
      { label: "Monthly Volume", value: "$28,450+" },
    ],
    techStack: ["Next.js 16", "Fastify", "PostgreSQL", "jsPDF", "Tailwind CSS"],
  },
  {
    slug: "shoponline",
    name: "ShopOnline",
    badge: "SMART ECOMMERCE",
    tagline: "Multi-Tenant Fashion E-Commerce Platform",
    liveLink: "https://www.najakclothing.com",
    overview:
      "ShopOnline is a multi-tenant e-commerce platform built for fashion and lifestyle brands. It gives each client a fully branded storefront, inventory management system, and admin dashboard — without them touching a single line of code. Najak Clothing was the first brand launched on ShopOnline, validating the platform in production.",
    problemText:
      "Fashion brands were losing customers to slow sites, manual inventory tracking, and clunky checkout flows.",
    problem: [
      "Slow mobile page loads causing drop-offs before checkout",
      "Inventory tracked manually in spreadsheets — stock-outs happening constantly",
      "Checkout friction causing abandoned carts, especially on mobile",
      "Brands couldn't run promotions or drop new collections without developer help",
    ],
    solutionText:
      "We built ShopOnline as a full SaaS platform — one codebase powering multiple brand storefronts with isolated admin panels and instant Razorpay payment processing.",
    solution: [
      "Sub-second storefronts with Next.js SSR and automatic image optimization",
      "Full multi-tenant admin: products, variants, inventory, collections, all in one panel",
      "Single-page mobile checkout with instant payment processing",
      "Promotions engine: percentage or flat discounts sitewide or per-product",
    ],
    features: [
      { title: "Multi-Tenant Storefronts", description: "Each brand gets their own branded storefront, custom domain, and admin panel." },
      { title: "Collections & Drops", description: "Create seasonal collections, featured drops, and curated lookbooks effortlessly." },
      { title: "Inventory Control", description: "Track stock by size, color, and variant with automatic low-stock alerts." },
      { title: "Mobile Checkout", description: "Fast single-page checkout designed to close sales on mobile devices." },
    ],
    metrics: [
      { label: "Mobile Page Speed", value: "95/100" },
      { label: "Cart Conversion", value: "+55%" },
      { label: "Stock-Out Incidents", value: "Zero" },
      { label: "Total Sales", value: "$4.2M+" },
    ],
    techStack: ["Next.js 16", "Express", "PostgreSQL", "Razorpay", "Tailwind CSS"],
  },
  {
    slug: "sydleads",
    name: "SydLeads",
    badge: "B2B LEAD ENGINE",
    tagline: "Multi-Channel Lead Capture & UTM Attribution Platform",
    liveLink: "https://leads.sydinnovations.com",
    overview:
      "SydLeads is a lead management platform built specifically for digital marketing agencies and sales teams. It captures leads in real time from Facebook Lead Ads, Google Lead Forms, Instagram, TikTok, website forms, and 6,000+ apps via Zapier — tagging every lead with full UTM attribution so agencies know exactly which ad sets drive revenue.",
    problemText:
      "Marketing agencies were managing client leads across separate tools with no single source of truth and lost UTM data.",
    problem: [
      "Leads from Facebook, Google, and websites lived in separate tools with no unified view",
      "UTM attribution data was lost — agencies couldn't prove which campaigns drove conversions",
      "No follow-up tracking meant hot leads went cold without anyone noticing",
      "Reports took hours to compile manually from multiple exports",
    ],
    solutionText:
      "We built a real-time capture engine with automatic UTM tagging, a five-stage lead pipeline, and isolated client workspaces.",
    solution: [
      "Real-time lead capture from all major ad platforms via webhooks and API",
      "Automatic capture of utm_source, utm_medium, utm_campaign, utm_ad, fbclid, gclid",
      "Five-stage pipeline (New → Contacted → Qualified → Converted → Lost) with audit log",
      "Isolated workspaces per client — leads, users, and reports never mix",
    ],
    features: [
      { title: "Multi-Channel Capture", description: "Capture from Facebook, Google, TikTok, Instagram, and web forms in real time." },
      { title: "Full UTM Attribution", description: "Every lead is tagged with campaign, ad set, source, and click ID metrics." },
      { title: "Lead Pipeline", description: "Five-stage pipeline with status history and per-agent activity tracking." },
      { title: "Multi-Workspace", description: "Fully isolated workspaces per client with independent API keys and reports." },
    ],
    metrics: [
      { label: "Sources Connected", value: "6,000+" },
      { label: "UTM Fields", value: "8 Auto" },
      { label: "Data Accuracy", value: "99.4%" },
      { label: "Leads Qualified", value: "500k+" },
    ],
    techStack: ["Next.js 16", "Node.js (Fastify)", "PostgreSQL", "Zapier Webhooks", "Drizzle ORM"],
  },
  {
    slug: "propertycrm",
    name: "PropertyCRM",
    badge: "REAL ESTATE OS",
    tagline: "AI-Powered Real Estate Sales Assistant & Milestone Management",
    liveLink: "https://propertycrm.sydinnovations.com/",
    overview:
      "PropertyCRM is a full-stack SaaS platform designed for real estate companies and developers to streamline their sales pipeline, construction-linked payment milestones, automated PDF invoicing, and customer relationship workflows.",
    problemText:
      "Real estate firms were losing leads due to slow follow-ups and lacked clear visibility into construction-linked payment stages.",
    problem: [
      "High lead leakage due to manual follow-ups",
      "Lack of visibility into construction-linked payment stages",
      "Tedious manual receipt and invoice generation",
    ],
    solutionText:
      "We implemented an AI-driven lead management system and automated the entire construction-linked payment workflow with instant receipt generation.",
    solution: [
      "AI-driven lead scoring and follow-up automation",
      "Construction-linked payment plan milestone management",
      "Automated PDF receipt and invoice generation",
    ],
    features: [
      { title: "Unit Management", description: "Track property units across multiple projects with auto-generation of unit types." },
      { title: "Construction Milestones", description: "Link payment plans directly to construction stages with automated invoicing." },
      { title: "Lead Automation", description: "AI-powered scoring and scheduled follow-ups to ensure no lead is lost." },
      { title: "Financial Reporting", description: "Real-time visibility into collection targets and construction progress." },
    ],
    metrics: [
      { label: "Deal Velocity", value: "3x Faster" },
      { label: "Lead Conversion", value: "+45%" },
      { label: "Error Reduction", value: "90%" },
      { label: "Listings Tracked", value: "50,000+" },
    ],
    techStack: ["Next.js 16", "Node.js", "PostgreSQL", "Prisma ORM", "AWS S3"],
  },
];
