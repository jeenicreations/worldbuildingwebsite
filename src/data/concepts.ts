import type { ServiceId } from "./services";

export interface ConceptItem {
  id: string;
  name: string;
  category: string;
  label: "Concept";
  accent: string;
  surface: string;
  ink: string;
  tagline: string;
  idea: string;
  customerFlow: string;
  suggestedServices: ServiceId[];
  screenTitle: string;
  screenSubtitle: string;
  screenSteps: string[];
}

export const CONCEPTS: ConceptItem[] = [
  {
    id: "mode",
    name: "Mode",
    category: "Fashion store",
    label: "Concept",
    accent: "rgba(255,255,255,0.22)",
    surface: "#181818",
    ink: "#FFFFFF",
    tagline: "Fast mobile browsing for seasonal collections.",
    idea: "A fashion storefront built around thumb-friendly category strips, clean size checks and quick enquiry or bag handoff.",
    customerFlow:
      "A shopper filters by fit and colour, checks fabric notes on a single product card and adds to bag without leaving the page.",
    suggestedServices: ["websites", "marketing"],
    screenTitle: "New Season",
    screenSubtitle: "Relaxed linen & structured cotton",
    screenSteps: ["Filter size", "Check fabric", "Add to bag"],
  },
  {
    id: "zest",
    name: "Zest",
    category: "Drinks campaign",
    label: "Concept",
    accent: "rgba(255,255,255,0.26)",
    surface: "#1C1C1C",
    ink: "#FFFFFF",
    tagline: "Bold launch campaign tied to a tasting enquiry.",
    idea: "A drink brand microsite pairing vivid campaign visuals with a direct stockist lookup and distributor enquiry sheet.",
    customerFlow:
      "A visitor taps a social ad, picks a flavour pack to preview and sends a sample enquiry for their shop or cafe.",
    suggestedServices: ["marketing", "websites"],
    screenTitle: "Citrus Spark",
    screenSubtitle: "Launch campaign & stockist page",
    screenSteps: ["Ad click", "Pick flavour", "Request pack"],
  },
  {
    id: "forma",
    name: "Forma",
    category: "Property enquiry site",
    label: "Concept",
    accent: "rgba(255,255,255,0.20)",
    surface: "#151515",
    ink: "#FFFFFF",
    tagline: "Filter homes by budget and request a viewing.",
    idea: "A property site focused on clear unit cards, simple budget filters and direct site-visit scheduling instead of cluttered brochures.",
    customerFlow:
      "A visitor filters homes by budget, checks plans and requests a viewing.",
    suggestedServices: ["websites", "seo"],
    screenTitle: "East Courtyard",
    screenSubtitle: "2 & 3 BHK residences",
    screenSteps: ["Filter budget", "Check plan", "Book viewing"],
  },
  {
    id: "sprint",
    name: "Sprint",
    category: "Shopping app",
    label: "Concept",
    accent: "rgba(255,255,255,0.24)",
    surface: "#161616",
    ink: "#FFFFFF",
    tagline: "Repeat essentials ordered in three quick taps.",
    idea: "A mobile shopping app designed for frequent local orders with saved baskets, slot selection and clear order status.",
    customerFlow:
      "A regular buyer opens saved essentials, selects a delivery window and confirms the basket without re-entering details.",
    suggestedServices: ["apps", "software"],
    screenTitle: "Daily Basket",
    screenSubtitle: "Same-day neighbourhood orders",
    screenSteps: ["Open list", "Pick slot", "Confirm order"],
  },
  {
    id: "north",
    name: "North",
    category: "Travel booking experience",
    label: "Concept",
    accent: "rgba(255,255,255,0.22)",
    surface: "#141414",
    ink: "#FFFFFF",
    tagline: "Simple itinerary browsing and trip enquiry.",
    idea: "A travel booking flow that replaces dense PDF itineraries with day-by-day mobile cards and a clear quote request.",
    customerFlow:
      "A traveller compares route highlights, picks travel dates and sends a group size enquiry straight from the itinerary page.",
    suggestedServices: ["websites", "apps", "seo"],
    screenTitle: "Coast & Hills",
    screenSubtitle: "Custom 5-day route preview",
    screenSteps: ["Pick dates", "Review stops", "Send enquiry"],
  },
  {
    id: "studio",
    name: "Studio",
    category: "Furniture store",
    label: "Concept",
    accent: "rgba(255,255,255,0.26)",
    surface: "#1A1A1A",
    ink: "#FFFFFF",
    tagline: "Room-first furniture showcase with finish swatches.",
    idea: "An online catalogue for made-to-order furniture emphasising clear dimensions, material options and showroom visit requests.",
    customerFlow:
      "A homeowner checks sofa dimensions, compares wood and fabric swatches and schedules a quick showroom visit.",
    suggestedServices: ["websites", "google-profile"],
    screenTitle: "Oak Lounge",
    screenSubtitle: "Made-to-order seating",
    screenSteps: ["Check size", "Compare finish", "Visit showroom"],
  },
];

export function getConceptById(id: string): ConceptItem | undefined {
  return CONCEPTS.find((c) => c.id === id);
}
