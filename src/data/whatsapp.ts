import { getServiceById, type ServiceId } from "@/data/services";
import { siteConfig } from "@/data/site";

export type EnquiryLanguage = "en" | "te";

export const WHATSAPP_PHONE = siteConfig.whatsappNumber.replace(/\D/g, "") || "919989173897";

const TELUGU_SERVICE_NAMES: Record<ServiceId | "other", string> = {
  websites: "వెబ్‌సైట్ డెవలప్‌మెంట్",
  apps: "యాప్ డెవలప్‌మెంట్",
  software: "సాఫ్ట్‌వేర్ డెవలప్‌మెంట్",
  seo: "SEO (సెర్చ్ ఇంజిన్ ఆప్టిమైజేషన్)",
  marketing: "డిజిటల్ మార్కెటింగ్",
  "google-profile": "గూగుల్ బిజినెస్ ప్రొఫైల్",
  attendance: "అటెండెన్స్ మేనేజ్‌మెంట్",
  other: "ఇతర వ్యాపార అవసరాలు",
};

const PAGE_SPECIFIC_EN: Record<string, string> = {
  "/services/websites":
    "Hello WORLDBUILDING, I am interested in developing a professional website for my business. Please share your website development packages.",
  "/services/apps":
    "Hello WORLDBUILDING, I would like to develop a mobile application. Please share the development process, pricing and timeline.",
  "/services/software":
    "Hello WORLDBUILDING, I need customised software for my business. I would like to discuss my requirements.",
  "/services/marketing":
    "Hello WORLDBUILDING, I am interested in generating more customers through digital marketing. Please share your services and pricing.",
  "/services/seo":
    "Hello WORLDBUILDING, I want to improve my website visibility on Google search through SEO. Please share your SEO services and process.",
  "/services/google-profile":
    "Hello WORLDBUILDING, I would like help setting up and improving my Google Business Profile so local customers can find my business easily.",
  "/services/attendance":
    "Hello WORLDBUILDING, I am interested in attendance and staff management tools for my team. Please share how it works and pricing.",
};

const PAGE_SPECIFIC_TE: Record<string, string> = {
  "/services/websites":
    "నమస్కారం WORLDBUILDING, నా వ్యాపారం కోసం ప్రొఫెషనల్ వెబ్‌సైట్ రూపొందించుకోవాలనుకుంటున్నాను. దయచేసి మీ వెబ్‌సైట్ డెవలప్‌మెంట్ ప్యాకేజీల వివరాలు పంపండి.",
  "/services/apps":
    "నమస్కారం WORLDBUILDING, నేను మొబైల్ యాప్ అభివృద్ధి చేయించాలనుకుంటున్నాను. దయచేసి ప్రక్రియ, ధర మరియు సమయం వివరాలు పంపండి.",
  "/services/software":
    "నమస్కారం WORLDBUILDING, నా వ్యాపారం కోసం కస్టమ్ సాఫ్ట్‌వేర్ అవసరం. నా అవసరాల గురించి మీతో చర్చించాలనుకుంటున్నాను.",
  "/services/marketing":
    "నమస్కారం WORLDBUILDING, డిజిటల్ మార్కెటింగ్ ద్వారా ఎక్కువ మంది కస్టమర్లను పొందాలనుకుంటున్నాను. దయచేసి మీ సేవలు మరియు ధరల వివరాలు పంపండి.",
  "/services/seo":
    "నమస్కారం WORLDBUILDING, SEO ద్వారా గూగుల్‌లో నా వెబ్‌సైట్ కనిపించేలా మెరుగుపరచుకోవాలనుకుంటున్నాను. దయచేసి మీ సేవల వివరాలు పంపండి.",
  "/services/google-profile":
    "నమస్కారం WORLDBUILDING, స్థానిక కస్టమర్లు నా వ్యాపారాన్ని సులభంగా కనుగొనేలా గూగుల్ బిజినెస్ ప్రొఫైల్‌ను మెరుగుపరచుకోవడానికి సహాయం కావాలి.",
  "/services/attendance":
    "నమస్కారం WORLDBUILDING, నా సిబ్బంది కోసం అటెండెన్స్ మేనేజ్‌మెంట్ టూల్ గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి వివరాలు మరియు ధర పంపండి.",
};

export function generateWhatsAppMessage({
  selectedIds,
  includeOther = false,
  pathname = "/",
  language = "en",
}: {
  selectedIds: ServiceId[];
  includeOther?: boolean;
  pathname?: string;
  language?: EnquiryLanguage;
}): string {
  const hasSelections = selectedIds.length > 0 || includeOther;

  if (!hasSelections) {
    if (language === "te") {
      return (
        PAGE_SPECIFIC_TE[pathname] ??
        "నమస్కారం WORLDBUILDING,\n\nమీ వ్యాపార సేవల గురించి నేను తెలుసుకోవాలనుకుంటున్నాను.\n\nదయచేసి ధరలు, ప్రాజెక్ట్ సమయం మరియు పూర్తి సేవల వివరాలు పంపండి.\n\nధన్యవాదాలు."
      );
    }
    return (
      PAGE_SPECIFIC_EN[pathname] ??
      "Hello WORLDBUILDING\n\nI am interested in your business services.\n\nPlease share your pricing, project timeline and complete service details.\n\nThank you."
    );
  }

  if (language === "te") {
    const bullets = selectedIds.map((id) => `• ${TELUGU_SERVICE_NAMES[id]}`);
    if (includeOther) bullets.push(`• ${TELUGU_SERVICE_NAMES.other}`);
    return [
      "నమస్కారం WORLDBUILDING",
      "",
      "మీ వ్యాపార సేవలపై నాకు ఆసక్తి ఉంది.",
      "",
      "నా అవసరాలు",
      ...bullets,
      "",
      "దయచేసి ధరలు, ప్రాజెక్ట్ సమయం మరియు పూర్తి సేవల వివరాలు పంపండి.",
      "",
      "ధన్యవాదాలు.",
    ].join("\n");
  }

  const bullets = selectedIds.map((id) => `• ${getServiceById(id)?.name ?? id}`);
  if (includeOther) bullets.push("• Other Business Requirements");

  return [
    "Hello WORLDBUILDING",
    "",
    "I am interested in your business services.",
    "",
    "My requirements",
    ...bullets,
    "",
    "Please share your pricing, project timeline and complete service details.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
