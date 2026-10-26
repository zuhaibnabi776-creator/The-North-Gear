export const BRAND = {
  name: "North Gear",
  fullName: "North Gear by Leyaqat Bhat",
  founder: "Leyaqat Bhat",
  tagline: "Discover Kashmir, Beyond the Ordinary.",
  legacyTagline: "Born in the Heart of the Valley",
  description:
    "Born in the heart of the valley, North Gear brings you closer to the real Kashmir. From snow-clad peaks to quiet meadow trails, we curate genuine mountain adventures and effortless travel experiences guided by true local insight.",
  extendedAbout:
    "Whether you're visiting Kashmir for the first time or returning to discover something new, we help you experience the valley's beauty, culture, and hospitality in a more meaningful way.",
  logoUrl: "/assets/logo/north-gear-logo.png",
  contacts: {
    email: "northgeartravel@gmail.com",
    phones: [
      {
        display: "+91 7780880409",
        raw: "+917780880409",
        cleanDigits: "917780880409",
        label: "Primary Bookings"
      },
      {
        display: "+91 8899660516",
        raw: "+918899660516",
        cleanDigits: "918899660516",
        label: "Direct Support"
      }
    ],
    instagram: {
      handle: "@theno_rthgear",
      url: "https://www.instagram.com/theno_rthgear?psln=YXoza2dzYmJ2bHF3"
    }
  },
  colors: {
    forestGreen: "#173D35",
    warmCopper: "#A85D32",
    softIvory: "#F8F7F3",
    pureWhite: "#FFFFFF",
    charcoal: "#202A2D",
    mutedSlate: "#727A80",
    mutedGold: "#C8A96B",
    borderSoft: "#E5E7EB"
  }
} as const;

export function getWhatsAppLink(phoneDigits: string, text?: string): string {
  const base = `https://wa.me/${phoneDigits}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}
