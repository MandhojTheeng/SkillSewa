import heroStudio from "@/assets/hero-studio.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import teamStudio from "@/assets/team-studio.jpg";
import caseElara from "@/assets/case-elara.jpg";
import caseHotel from "@/assets/case-hotel.jpg";

export const LOGOS = ["VELOCITY", "FORMA", "ODYSSEY", "LUMINA", "KINETIC", "HALCYON", "NORTHWIND"];

export const SERVICES_DETAIL = [
  {
    no: "01",
    tag: "Commerce",
    title: "Shopify Plus & WordPress",
    body: "High-converting storefronts and content platforms built for speed, scale, and effortless management by your team.",
    items: ["Headless Shopify", "WooCommerce", "Custom themes", "Migrations"],
  },
  {
    no: "02",
    tag: "Performance",
    title: "Search & Authority",
    body: "Technical SEO, content architecture, and paid acquisition that compound month over month into durable organic growth.",
    items: ["Technical SEO audits", "Content strategy", "Google & Meta Ads"],
  },
  {
    no: "03",
    tag: "Mobile",
    title: "iOS & Android Engineering",
    body: "Native-grade cross-platform applications with the polish, performance, and product instincts users return to.",
    items: ["React Native", "Swift", "Kotlin"],
  },
  {
    no: "04",
    tag: "Identity",
    title: "Branding & UI/UX",
    body: "Visual systems and product interfaces that communicate trust, clarity, and intention before a single word is read.",
    items: ["Brand systems", "Design systems", "Product UX"],
  },
];

export const CASES = [
  {
    image: caseElara,
    client: "Elara Skincare",
    title: "Re-engineering a luxury beauty storefront",
    tag: "Shopify Plus · Brand",
    metric: "+142% revenue",
  },
  {
    image: caseHotel,
    client: "Halcyon Resorts",
    title: "A booking experience that feels like the suite",
    tag: "Custom Web · UX",
    metric: "3.4× direct bookings",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Most agencies talk in slide decks. Aether shipped a re-platform in 11 weeks that quietly carried us through our biggest launch ever.",
    name: "Priya Anand",
    role: "VP Digital, Elara Skincare",
  },
  {
    quote:
      "They argued with us in the right places. The site is faster, the brand is sharper, and our team can finally update content without a ticket.",
    name: "Marcus Holt",
    role: "Founder, Halcyon Resorts",
  },
  {
    quote:
      "What I appreciated most was the restraint — they removed three things for every one they added. The result feels deeply considered.",
    name: "Sana Iqbal",
    role: "Head of Brand, Northwind Travel",
  },
];

export const PROCESS = [
  {
    no: "01",
    title: "Discovery & audit",
    body: "Two weeks inside your business — analytics, interviews, and a brutally honest read on where the friction lives.",
  },
  {
    no: "02",
    title: "Strategy & blueprint",
    body: "A directional document, not a 90-page deck. Site architecture, brand moves, and the measurable bets we're making.",
  },
  {
    no: "03",
    title: "Design & engineering",
    body: "Senior leads, never juniors handed a Figma file. Weekly Loom walkthroughs and a staging URL from day one.",
  },
  {
    no: "04",
    title: "Launch & compounding",
    body: "We don't disappear at launch. A 90-day optimisation window plus an ongoing partnership if it earns its keep.",
  },
];

export const FAQ = [
  {
    q: "How long does a typical engagement take?",
    a: "A brand site lands in 6–8 weeks. A full Shopify Plus or custom application is usually 12–20 weeks depending on scope and integrations.",
  },
  {
    q: "Do you work with companies outside the UK?",
    a: "Most of our work is international — we currently partner with brands across the US, EU, GCC, and South Asia. Async-first by default, with overlap windows agreed in week one.",
  },
  {
    q: "Can you handle ongoing maintenance?",
    a: "Yes. After launch we offer monthly retainers covering hosting, monitoring, content updates, SEO, and a dedicated lead on Slack.",
  },
  {
    q: "What's a realistic budget to start a conversation?",
    a: "Engagements typically begin at $18k for a brand site and $45k+ for commerce or custom software. We'll tell you in the first call if we're not the right fit.",
  },
];

export { heroStudio, dashboardPreview, teamStudio };

