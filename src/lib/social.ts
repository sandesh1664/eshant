/**
 * ARUN KC — centralized social configuration.
 *
 * These are the client's real, verified profile URLs. Do NOT edit, shorten,
 * "clean up" or guess them — copy any change exactly as supplied by the client.
 *
 * Icons: official brand glyphs from Simple Icons (CC0). LinkedIn is no longer
 * distributed by Simple Icons, so its official "in" glyph path is embedded below.
 */
import { siFacebook, siInstagram, siTiktok, siWhatsapp } from "simple-icons";

export type SocialId = "instagram" | "whatsapp" | "facebook" | "linkedin" | "tiktok";

export type SocialLink = {
  id: SocialId;
  /** Platform name */
  label: string;
  /** Public handle / short descriptor shown in editorial layouts */
  handle: string;
  /** Exact URL supplied by the client */
  url: string;
  /** Call-to-action copy */
  cta: string;
  /** Accessible label for icon-only links */
  ariaLabel: string;
  /** 24×24 SVG path of the official platform glyph */
  path: string;
  /** Official brand colour (used only for subtle hover accents) */
  hex: string;
};

const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ronnie71909",
    url: "https://www.instagram.com/ronnie71909?hvrq=MXZtZGV5NjE5MzFpdg==",
    cta: "Follow on Instagram",
    ariaLabel: "Follow Arun KC on Instagram (opens in a new tab)",
    path: siInstagram.path,
    hex: `#${siInstagram.hex}`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "Direct message",
    url: "https://wa.me/qr/TPOYSU3VRWW5J1",
    cta: "WhatsApp Me",
    ariaLabel: "Message Arun KC on WhatsApp (opens in a new tab)",
    path: siWhatsapp.path,
    hex: `#${siWhatsapp.hex}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "arun.kc.918572",
    url: "https://www.facebook.com/arun.kc.918572",
    cta: "Find Me on Facebook",
    ariaLabel: "Find Arun KC on Facebook (opens in a new tab)",
    path: siFacebook.path,
    hex: `#${siFacebook.hex}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/arun-kc",
    url: "https://www.linkedin.com/in/arun-kc-7623692b8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    cta: "Connect on LinkedIn",
    ariaLabel: "Connect with Arun KC on LinkedIn (opens in a new tab)",
    path: LINKEDIN_PATH,
    hex: "#0A66C2",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@arunkc230",
    url: "https://www.tiktok.com/@arunkc230?_r=1&_t=ZS-9BnMYYCOx7t",
    cta: "Follow on TikTok",
    ariaLabel: "Follow Arun KC on TikTok (opens in a new tab)",
    path: siTiktok.path,
    hex: `#${siTiktok.hex}`,
  },
];

export const socialById = Object.fromEntries(socialLinks.map((s) => [s.id, s])) as Record<SocialId, SocialLink>;

/** Primary WhatsApp contact (client-supplied QR link) */
export const whatsappContact = socialById.whatsapp;

/** Shared attributes for every external link */
export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
