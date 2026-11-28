/**
 * ARUN KC — single source of truth for all editorial copy.
 *
 * IMPORTANT (editorial integrity):
 * - Only facts supplied by the client live here. Do not add employers, credits,
 *   awards, campaigns or dates that have not been confirmed by Arun.
 * - Stats marked `verified: false` render with a discreet footnote until the
 *   client confirms their exact wording. Flip to `true` once confirmed.
 * - Experience chapters accept optional `year` and `place` fields. When a year is
 *   supplied it replaces the roman numeral automatically.
 */

export const site = {
  name: "Arun KC",
  monogram: "AK",
  brand: "Multidisciplinary Talent",
  issue: "Issue 01",
  location: "Abu Dhabi",
  country: "UAE",
  coordinates: "24.4539° N — 54.3773° E",
  tagline: "The many disciplines of one man.",
  height: "177 CM",
  categories: "Commercial · Editorial · Lifestyle",
  disciplines: [
    "Actor",
    "Model",
    "Fitness Trainer",
    "Martial Artist",
    "Professional Barista",
    "Creator",
  ],
  url: "https://arunkc.com",
};

/** Local UAE number 052 158 1882 → international 971 52 158 1882 */
export const whatsapp = {
  display: "+971 52 158 1882",
  local: "052 158 1882",
  number: "971521581882",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Identity", href: "#identity" },
  { label: "Disciplines", href: "#disciplines" },
  { label: "Experience", href: "#experience" },
  { label: "Reel", href: "#reel" },
  { label: "Contact", href: "#contact" },
] as const;

export const bio = {
  lead: "Arun KC is a multidisciplinary talent based in Abu Dhabi, United Arab Emirates.",
  body: "Actor, model, fitness trainer, martial artist, professional barista and creator — a 2nd Dan black belt in Taekwondo who brings the same discipline to every frame, every training session and every cup. Presence on camera. Precision in movement. Genuine warmth in hospitality.",
};

export const profileDisciplines = [
  { no: "01", title: "Actor", note: "Screen & performance" },
  { no: "02", title: "Model", note: "Commercial · Editorial · Lifestyle" },
  { no: "03", title: "Fitness Trainer", note: "Strength & conditioning" },
  { no: "04", title: "Martial Artist", note: "Taekwondo — 2nd Dan" },
  { no: "05", title: "Professional Barista", note: "Specialty coffee & hospitality" },
  { no: "06", title: "Creator", note: "Content & visual storytelling" },
];

export type Stat = {
  value: string;
  /** numeric part used for the count-up animation */
  count?: number;
  suffix?: string;
  label: string;
  verified: boolean;
};

export const stats: Stat[] = [
  { value: "400+", count: 400, suffix: "+", label: "Customers / Shift", verified: false },
  { value: "30", count: 30, label: "Team Environment", verified: false },
  { value: "50+", count: 50, suffix: "+", label: "Customer Reviews / Mentions", verified: false },
  { value: "2nd Dan", label: "Taekwondo", verified: true },
];

export type Chapter = {
  numeral: string;
  year?: string;
  place?: string;
  discipline: string;
  title: string;
  text: string;
  image: "belt" | "espresso" | "kettlebell" | "abudhabi" | "prayer";
};

export const chapters: Chapter[] = [
  {
    numeral: "I",
    discipline: "Martial Arts",
    title: "The Discipline",
    text: "Formal training in Taekwondo, holding the rank of 2nd Dan black belt — the foundation of control, timing and respect behind everything else.",
    image: "belt",
  },
  {
    numeral: "II",
    discipline: "Specialty Coffee",
    title: "The Craft",
    text: "Professional barista — espresso, manual brewing and the quiet art of hospitality behind the bar.",
    image: "espresso",
  },
  {
    numeral: "III",
    discipline: "Fitness",
    title: "The Body",
    text: "Fitness trainer focused on strength, conditioning and physical performance.",
    image: "kettlebell",
  },
  {
    numeral: "IV",
    discipline: "Modelling",
    title: "The Frame",
    text: "Commercial, editorial and lifestyle work, based in Abu Dhabi.",
    image: "abudhabi",
  },
  {
    numeral: "V",
    discipline: "Acting & Creation",
    title: "The Screen",
    text: "Performance for camera and original content — the next chapter, now in production.",
    image: "prayer",
  },
];

export const showreel = {
  title: "Showreel 001",
  duration: "90 seconds of performance",
  /** Drop the client's video into /public/video and set the path, e.g. "/video/showreel-001.mp4" */
  src: null as string | null,
};

export const nextIssue = ["Acting", "Fashion", "Fitness", "Coffee", "Campaigns", "Film"];

export const bookingActions = [
  {
    label: "Cast Me",
    note: "Film · TV · Commercial",
    message: "Hello Arun, I would like to discuss a casting opportunity with you.",
  },
  {
    label: "Book Me",
    note: "Modelling · Training · Events",
    message: "Hello Arun, I would like to book you for a project.",
  },
  {
    label: "Collaborate",
    note: "Brands · Creators · Coffee",
    message: "Hello Arun, I would love to collaborate with you.",
  },
];
