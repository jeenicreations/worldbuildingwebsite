import type { ServiceId } from "@/data/services";

interface GlyphProps {
  id: ServiceId;
  size?: number;
  className?: string;
}

export function ServiceObject({ id, size = 84, className = "" }: GlyphProps) {
  switch (id) {
    case "websites":
      // WEB — Vibrant Orange (#FF5A13)
      return (
        <svg viewBox="0 0 120 96" width={size} height={size * 0.8} className={className} aria-hidden="true">
          <defs>
            <linearGradient id="wb-lap-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D1D1D" />
              <stop offset="100%" stopColor="#0D0D0D" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="86" rx="46" ry="6" fill="rgba(0,0,0,0.55)" />
          <rect x="20" y="14" width="80" height="54" rx="7" fill="#0D0D0D" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <rect x="25" y="19" width="70" height="44" rx="4" fill="url(#wb-lap-screen)" />
          <rect x="30" y="25" width="38" height="10" rx="3" fill="#FF5A13" />
          <rect x="30" y="40" width="24" height="17" rx="3" fill="#F3EEDC" />
          <rect x="58" y="40" width="32" height="7" rx="2" fill="#00B894" />
          <rect x="58" y="50" width="22" height="7" rx="2" fill="#408CFF" />
          <path d="M10 68h100l-6 12H16L10 68Z" fill="#1C1C1C" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <rect x="46" y="70" width="28" height="4" rx="2" fill="#FF5A13" />
        </svg>
      );

    case "apps":
      // APPS — Electric Blue (#408CFF)
      return (
        <svg viewBox="0 0 84 116" width={size * 0.72} height={size} className={className} aria-hidden="true">
          <defs>
            <linearGradient id="wb-phone-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#408CFF" />
              <stop offset="55%" stopColor="#00C8FF" />
              <stop offset="100%" stopColor="#408CFF" />
            </linearGradient>
          </defs>
          <ellipse cx="42" cy="108" rx="24" ry="5" fill="rgba(0,0,0,0.55)" />
          <rect x="14" y="8" width="56" height="94" rx="13" fill="#0D0D0D" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <rect x="19" y="13" width="46" height="84" rx="9" fill="url(#wb-phone-glass)" />
          <rect x="31" y="17" width="22" height="4" rx="2" fill="#0D0D0D" />
          <rect x="25" y="29" width="34" height="22" rx="5" fill="rgba(255,255,255,0.28)" />
          <rect x="25" y="57" width="15" height="15" rx="4" fill="#F3EEDC" />
          <rect x="44" y="57" width="15" height="15" rx="4" fill="#00B894" />
          <rect x="25" y="78" width="34" height="10" rx="5" fill="#0D0D0D" />
          <path d="M22 20L52 13L30 68Z" fill="rgba(255,255,255,0.18)" />
        </svg>
      );

    case "software":
      // SOFTWARE — Cyan Blue (#00C8FF)
      return (
        <svg viewBox="0 0 112 104" width={size} height={size * 0.92} className={className} aria-hidden="true">
          <ellipse cx="56" cy="95" rx="40" ry="6" fill="rgba(0,0,0,0.55)" />
          <rect x="14" y="14" width="84" height="68" rx="12" fill="#00C8FF" />
          <rect x="22" y="24" width="68" height="48" rx="7" fill="#0D0D0D" />
          <rect x="28" y="31" width="16" height="34" rx="4" fill="#F3EEDC" />
          <rect x="48" y="31" width="16" height="22" rx="4" fill="#FF5A13" />
          <rect x="68" y="31" width="16" height="34" rx="4" fill="#00B894" />
          <circle cx="56" cy="60" r="5" fill="#FFD43B" />
        </svg>
      );

    case "seo":
      // SEO — Emerald Green (#00B894)
      return (
        <svg viewBox="0 0 108 108" width={size} height={size} className={className} aria-hidden="true">
          <ellipse cx="54" cy="99" rx="34" ry="5" fill="rgba(0,0,0,0.55)" />
          <rect x="66" y="64" width="14" height="32" rx="7" transform="rotate(-42 73 80)" fill="#F3EEDC" />
          <circle cx="46" cy="46" r="32" fill="#0D0D0D" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          <circle cx="46" cy="46" r="24" fill="#00B894" />
          <circle cx="46" cy="46" r="16" fill="#00C8FF" opacity="0.4" />
          <path d="M33 36c6-7 16-9 24-4" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.88" />
        </svg>
      );

    case "marketing":
      // DIGITAL MARKETING / ADS — Golden Yellow (#FFD43B)
      return (
        <svg viewBox="0 0 116 100" width={size} height={size * 0.86} className={className} aria-hidden="true">
          <ellipse cx="56" cy="91" rx="36" ry="5" fill="rgba(0,0,0,0.55)" />
          <rect x="34" y="54" width="13" height="28" rx="6" transform="rotate(14 40 68)" fill="#F3EEDC" />
          <path d="M22 42L78 16v52L22 50V42Z" fill="#FFD43B" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="78" cy="42" rx="11" ry="26" fill="#0D0D0D" stroke="#F3EEDC" strokeWidth="1.5" />
          <ellipse cx="78" cy="42" rx="6" ry="18" fill="#FF5A13" />
          <path d="M96 28l9-5M99 42h10M96 56l9 5" stroke="#FFD43B" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case "google-profile":
      // GOOGLE PROFILE — Electric Blue (#408CFF)
      return (
        <svg viewBox="0 0 96 112" width={size * 0.86} height={size} className={className} aria-hidden="true">
          <ellipse cx="48" cy="101" rx="28" ry="6" fill="rgba(0,0,0,0.55)" />
          <path
            d="M48 10C28 10 14 25 14 45c0 24 34 54 34 54s34-30 34-54c0-20-14-35-34-35Z"
            fill="#408CFF"
            stroke="#0D0D0D"
            strokeWidth="3.5"
          />
          <circle cx="48" cy="44" r="18" fill="#F3EEDC" />
          <circle cx="48" cy="44" r="10" fill="#FFD43B" />
          <circle cx="48" cy="44" r="4.5" fill="#0D0D0D" />
        </svg>
      );

    case "attendance":
      // ATTENDANCE — Emerald Green (#00B894)
      return (
        <svg viewBox="0 0 112 104" width={size} height={size * 0.92} className={className} aria-hidden="true">
          <ellipse cx="56" cy="95" rx="40" ry="6" fill="rgba(0,0,0,0.55)" />
          <rect x="12" y="20" width="88" height="62" rx="31" fill="#0D0D0D" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <circle cx="38" cy="51" r="21" fill="#00B894" />
          <circle cx="38" cy="51" r="8" fill="#F3EEDC" />
          <circle cx="74" cy="51" r="21" fill="#408CFF" />
          <circle cx="74" cy="51" r="8" fill="#F3EEDC" />
          <line x1="38" y1="34" x2="38" y2="43" stroke="#0D0D0D" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="74" y1="51" x2="86" y2="41" stroke="#0D0D0D" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ServiceMiniIcon({ id }: { id: ServiceId }) {
  return <ServiceObject id={id} size={36} />;
}
