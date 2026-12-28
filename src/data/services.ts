export type ServiceId =
  | "websites"
  | "apps"
  | "software"
  | "seo"
  | "marketing"
  | "google-profile"
  | "attendance";

export type ServiceTier = "core" | "specialist";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: ServiceId;
  index: string;
  name: string;
  shortName: string;
  slug: string;
  tier: ServiceTier;
  accent: string;
  summary: string;
  heroLine: string;
  problem: string;
  solution: string;
  scopeOptions: string[];
  deliverables: string[];
  related: ServiceId[];
  faqs: ServiceFaq[];
  demoTitle: string;
  demoCaption: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    index: "01",
    name: "Website development",
    shortName: "Websites",
    slug: "/services/websites",
    tier: "core",
    accent: "#FF5A13",
    summary: "Fast, mobile-first business sites, landing pages and stores built to turn visits into enquiries.",
    heroLine: "Give every visitor a clear next step.",
    problem:
      "Many business websites look dated on phones, hide contact options or make it hard for buyers to understand what you offer.",
    solution:
      "We structure your pages around what customers actually want to check first, then build a fast site that is simple to browse and enquire from.",
    scopeOptions: ["Business websites", "Landing pages", "E-commerce storefronts"],
    deliverables: [
      "Responsive page layouts designed for phone screens first",
      "Clear enquiry, product or booking flows wired to your destination",
      "Clean page structure, metadata and handover access",
    ],
    related: ["seo", "marketing", "google-profile"],
    faqs: [
      {
        question: "Will the website work well on older phones?",
        answer:
          "Yes. Layouts are built mobile-first with compressed assets and simple navigation so pages stay readable and responsive on smaller screens.",
      },
      {
        question: "Can I add online ordering or payments later?",
        answer:
          "Yes. We can launch with product listings and enquiry actions first, then connect checkout or inventory when your business is ready.",
      },
    ],
    demoTitle: "Mobile storefront flow",
    demoCaption: "Example data — filter items, inspect details and prepare an enquiry.",
  },
  {
    id: "apps",
    index: "02",
    name: "App development",
    shortName: "Apps",
    slug: "/services/apps",
    tier: "core",
    accent: "#F12488",
    summary: "Customer and team apps for booking, ordering, loyalty and repeat day-to-day workflows.",
    heroLine: "Put repeat tasks within a tap.",
    problem:
      "When repeat customers have to call, message and wait for confirmation every time they book or order, sales slip through the cracks.",
    solution:
      "We build focused mobile experiences that let customers complete common actions quickly while keeping your staff organised behind the scenes.",
    scopeOptions: ["Android apps", "iOS apps", "Admin workflows"],
    deliverables: [
      "Interactive screen prototype covering the main customer journey",
      "Customer app flows for booking, browsing or status checks",
      "Simple admin view for managing requests and updates",
    ],
    related: ["websites", "software", "marketing"],
    faqs: [
      {
        question: "Do I need both Android and iOS on day one?",
        answer:
          "Not always. We help you choose based on your customers and budget, starting with the platform or mobile web flow that solves the main problem first.",
      },
      {
        question: "Can the app connect to my existing website or staff tool?",
        answer:
          "Yes. Shared accounts and data models are scoped up front so bookings and orders appear in one place.",
      },
    ],
    demoTitle: "Service booking flow",
    demoCaption: "Example data — pick a service, choose a time slot and review the booking.",
  },
  {
    id: "software",
    index: "03",
    name: "Software development",
    shortName: "Software",
    slug: "/services/software",
    tier: "core",
    accent: "#073FDB",
    summary: "Custom internal tools, CRMs, dashboards and invoicing systems tailored to how your team works.",
    heroLine: "Know where every enquiry stands.",
    problem:
      "Spreadsheets, scattered chats and paper notes break down as soon as more than one person handles leads, orders or billing.",
    solution:
      "We replace repetitive manual tracking with focused internal software built around the exact steps your staff follow every day.",
    scopeOptions: ["Custom CRM", "Operations dashboards", "Invoices and workflow automation"],
    deliverables: [
      "Workflow map covering statuses, roles and handoffs",
      "Browser-based workspace built for quick staff updates",
      "Data export options and clear team handover guide",
    ],
    related: ["attendance", "websites", "apps"],
    faqs: [
      {
        question: "Can you import records from our current spreadsheets?",
        answer:
          "Yes. We review your columns, clean duplicates with you and structure the new tool so existing records carry over cleanly.",
      },
      {
        question: "Who gets access to different screens?",
        answer:
          "We define basic owner and staff roles in the scope so people only see the tools and records relevant to their job.",
      },
    ],
    demoTitle: "Lead pipeline board",
    demoCaption: "Example data — move a sample lead through New, Follow-up and Won.",
  },
  {
    id: "seo",
    index: "04",
    name: "Search engine optimisation",
    shortName: "SEO",
    slug: "/services/seo",
    tier: "core",
    accent: "#0BAB89",
    summary: "Technical fixes, clear page copy and structured data that help the right customers find you.",
    heroLine: "Help customers find the right page.",
    problem:
      "If your site is slow, missing clear service pages or poorly structured for search engines, local and global buyers will click competitors first.",
    solution:
      "We tighten your technical foundations, rewrite key titles and pages around real buyer searches and track what brings useful visits.",
    scopeOptions: ["Technical fixes", "On-page content", "Search reporting"],
    deliverables: [
      "Technical audit covering crawlability, speed and mobile usability",
      "Page title, heading and description updates for priority services",
      "Plain-language summary of search visibility and next actions",
    ],
    related: ["websites", "google-profile", "marketing"],
    faqs: [
      {
        question: "Do you guarantee a #1 ranking on Google?",
        answer:
          "No. Search rankings depend on competition, location and Google's systems. We focus on solid technical hygiene, useful pages and steady improvements.",
      },
      {
        question: "Is SEO only useful for new websites?",
        answer:
          "No. Existing websites often gain faster improvements once broken links, slow pages and unclear service headings are fixed.",
      },
    ],
    demoTitle: "Search snippet preview",
    demoCaption: "Example data — edit the page title and description to see how it appears.",
  },
  {
    id: "marketing",
    index: "05",
    name: "Digital marketing",
    shortName: "Marketing",
    slug: "/services/marketing",
    tier: "core",
    accent: "#F12488",
    summary: "Focused ad campaigns, landing pages and social content connected directly to real enquiries.",
    heroLine: "Connect ad clicks to enquiries.",
    problem:
      "Boosting random posts or running ads to a confusing homepage burns budget without telling you which campaigns brought real buyers.",
    solution:
      "We align each campaign creative with a dedicated landing page and simple lead handoff so you can see where enquiries come from.",
    scopeOptions: ["Meta Ads", "Google Ads", "Social content"],
    deliverables: [
      "Campaign structure built around a specific offer or audience",
      "Matching ad copy and landing page flow for cleaner conversions",
      "Simple reporting separating media spend from enquiry actions",
    ],
    related: ["websites", "seo", "google-profile"],
    faqs: [
      {
        question: "Is ad spend included in your service fee?",
        answer:
          "No. Ad spend is paid directly by your business to Google or Meta and scoped separately from our campaign management fee.",
      },
      {
        question: "Can you guarantee a specific number of leads or return?",
        answer:
          "No. Campaign performance varies by market, offer and budget. We build clean tracking and test steadily so decisions stay grounded in real results.",
      },
    ],
    demoTitle: "Campaign-to-lead flow",
    demoCaption: "Example data — switch between the ad creative, landing page and lead handoff.",
  },
  {
    id: "google-profile",
    index: "06",
    name: "Google Business Profile",
    shortName: "Google Profile",
    slug: "/services/google-profile",
    tier: "specialist",
    accent: "#0BAB89",
    summary: "Complete, accurate local listings so nearby customers can check hours, photos and directions fast.",
    heroLine: "Make the trip to your shop easier.",
    problem:
      "Outdated opening hours, missing categories or sparse photos cause nearby customers to skip your listing and call someone else.",
    solution:
      "We organise your business details, service categories, photo checklist and update rhythm so people can find and trust your location.",
    scopeOptions: ["Business information", "Categories and services", "Profile updates"],
    deliverables: [
      "Structured listing setup covering hours, services and contact actions",
      "Primary and secondary category alignment with clear descriptions",
      "Simple guide for adding photos, updates and handling verification",
    ],
    related: ["seo", "websites", "marketing"],
    faqs: [
      {
        question: "Do you handle Google verification?",
        answer:
          "We guide you through the steps and prepare accurate details, though final verification is always subject to Google's review process.",
      },
      {
        question: "Can one business manage multiple branches?",
        answer:
          "Yes. Each physical location can be scoped with consistent naming, accurate hours and branch-specific contact links.",
      },
    ],
    demoTitle: "Local listing preview",
    demoCaption: "Example data — switch between hours, photos and directions views.",
  },
  {
    id: "attendance",
    index: "07",
    name: "Attendance and staff tools",
    shortName: "Attendance",
    slug: "/services/attendance",
    tier: "specialist",
    accent: "#FF5A13",
    summary: "Clear shift visibility for check-ins, leave requests, remote teams and branch summaries.",
    heroLine: "See who is in, on leave or working remotely.",
    problem:
      "Paper registers and scattered morning messages make it hard to track shifts, handle leave requests or prepare monthly records.",
    solution:
      "We build lightweight attendance workspaces where owners can check daily status across teams and export clean records when needed.",
    scopeOptions: ["Check-in tracking", "Leave requests", "Branch views and exportable records"],
    deliverables: [
      "Daily shift view grouped by status and branch",
      "Simple check-in and leave request workflow for staff",
      "Exportable attendance records ready for payroll review",
    ],
    related: ["software", "apps", "websites"],
    faqs: [
      {
        question: "Does the demo collect staff location or live data?",
        answer:
          "No. The interactive example on this page uses mock data only and requests no live staff data, location or browser permissions.",
      },
      {
        question: "Can this fit into a larger internal software system?",
        answer:
          "Yes. Attendance tools can launch standalone or connect directly to custom CRM, task and reporting screens.",
      },
    ],
    demoTitle: "Shift status filter",
    demoCaption: "Example data — filter a sample shift by In, On leave or Remote.",
  },
];

export const CORE_SERVICES = SERVICES.filter((s) => s.tier === "core");
export const SPECIALIST_SERVICES = SERVICES.filter((s) => s.tier === "specialist");

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export interface ProblemPreset {
  id: string;
  title: string;
  summary: string;
  serviceIds: ServiceId[];
  reason: string;
}

export const PROBLEM_PRESETS: ProblemPreset[] = [
  {
    id: "enquiries",
    title: "I need more enquiries",
    summary: "Make it easier for buyers to discover your offer and send a clear request.",
    serviceIds: ["websites", "seo", "marketing"],
    reason:
      "A clear website catches the enquiry, SEO builds steady search discovery and digital marketing brings targeted visitors right away.",
  },
  {
    id: "local-visibility",
    title: "Customers can't find my shop",
    summary: "Help nearby people spot your hours, directions and services on Google.",
    serviceIds: ["google-profile", "seo"],
    reason:
      "Google Business Profile puts accurate details in local results while SEO strengthens your website pages for nearby searches.",
  },
  {
    id: "staff-tracking",
    title: "I track my staff manually",
    summary: "Replace paper registers and messy chat threads with one simple workspace.",
    serviceIds: ["attendance", "software"],
    reason:
      "Attendance tools track shifts and leave clearly, and custom software ties those records into your wider day-to-day operations.",
  },
];
