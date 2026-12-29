export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  whatsappNumber: string; // International digits only, e.g. "919876543210". Leave empty until verified.
  email: string;          // Verified studio email. Leave empty until configured.
  phone: string;          // Verified phone number. Leave empty until configured.
  siteUrl: string;        // Production origin without trailing slash, e.g. "https://example.com".
  socialLinks: SocialLink[];
}

/**
 * Editable owner configuration.
 * Keep fields empty until verified details are ready.
 * Never add placeholder phone numbers, addresses, or emails here.
 */
export const siteConfig: SiteConfig = {
  brandName: "WORLDBUILDING",
  whatsappNumber: "919989173897",
  email: "",
  phone: "+91 9989173897",
  // TODO: Replace with your live production domain (no trailing slash), e.g. "https://worldbuilding.in"
  siteUrl: "https://yourdomain.com",
  socialLinks: [
    // TODO: Replace with your verified profile URLs
    // { label: "Instagram", url: "https://instagram.com/yourhandle" },
    // { label: "LinkedIn", url: "https://linkedin.com/company/yourcompany" },
    // { label: "Facebook", url: "https://facebook.com/yourpage" },
  ],
};

export const STUDIO_STATEMENT =
  "Running a business already means juggling customers, staff and sales. Your website, ads and internal tools should work together. WORLDBUILDING brings the people who build them to the same table.";

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/concepts", label: "Concepts" },
  { href: "/studio", label: "Studio" },
  { href: "/plan", label: "Build my plan" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Services",
    links: [
      { href: "/services/websites", label: "Websites" },
      { href: "/services/apps", label: "Apps" },
      { href: "/services/software", label: "Software" },
      { href: "/services/seo", label: "SEO" },
      { href: "/services/marketing", label: "Digital marketing" },
      { href: "/services/google-profile", label: "Google Business Profile" },
      { href: "/services/attendance", label: "Attendance tools" },
    ],
  },
  {
    title: "Studio",
    links: [
      { href: "/concepts", label: "Concepts" },
      { href: "/studio", label: "How we work" },
      { href: "/plan", label: "Build my plan" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Brief",
    description: "Define one customer problem.",
    deliverable: "A short written scope listing the goal, users and features.",
  },
  {
    step: "02",
    title: "Prototype",
    description: "Test the most important flow on a phone.",
    deliverable: "A clickable screen flow you can review before full build.",
  },
  {
    step: "03",
    title: "Build",
    description: "Implement and check the agreed features.",
    deliverable: "A working preview tested on mobile and desktop screens.",
  },
  {
    step: "04",
    title: "Launch",
    description: "Hand over access and agree on next steps.",
    deliverable: "Live deployment, account access and a clear handover note.",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "Can I combine multiple services in one project?",
    answer:
      "Yes. You can start with one service or combine several, such as a website with SEO or an app with internal staff tools. Building them together keeps design, accounts and data consistent.",
  },
  {
    question: "Do you redesign existing websites and apps?",
    answer:
      "Yes. We can review what already works, keep your domain and useful content, and rebuild the parts that slow visitors down or make updates difficult.",
  },
  {
    question: "What do I need to supply to get started?",
    answer:
      "A plain summary of what your business sells, who your customers are and what is currently getting in the way. Logos, photos and product lists can be shared after we agree on scope.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Scope sets the price. After you share your plan, we break down the features, screens or campaigns required and share a clear quote before any work begins.",
  },
  {
    question: "Is ad spend included in digital marketing?",
    answer:
      "No. Ad budget paid to platforms like Google or Meta is separate from studio service fees, so you always control what goes directly into media spend.",
  },
  {
    question: "How do ongoing changes work after launch?",
    answer:
      "You can request individual updates when needed or agree on a monthly support scope for regular content changes, tracking reviews and improvements.",
  },
  {
    question: "When can work begin?",
    answer:
      "Once the scope is agreed and any required access or starter materials are ready, we confirm the start date and schedule your first prototype review.",
  },
] as const;
