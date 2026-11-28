import type { StaticImageData } from "next/image";

import coverVestCut from "@/assets/images/cover-vest-cut.webp";
import coverLinenCut from "@/assets/images/cover-linen-cut.webp";
import vest from "@/assets/images/vest.jpg";
import linen from "@/assets/images/linen.jpg";
import prayer from "@/assets/images/prayer.jpg";
import prayerBw from "@/assets/images/prayer-bw.jpg";
import abudhabi from "@/assets/images/abudhabi.jpg";
import abudhabiBw from "@/assets/images/abudhabi-bw.jpg";
import headshot from "@/assets/images/headshot.jpg";
import headshotBw from "@/assets/images/headshot-bw.jpg";
import moodBarbell from "@/assets/images/mood-barbell.jpg";
import moodKettlebell from "@/assets/images/mood-kettlebell.jpg";
import moodBelt from "@/assets/images/mood-belt.jpg";
import moodDojang from "@/assets/images/mood-dojang.jpg";
import moodEspresso from "@/assets/images/mood-espresso.jpg";
import moodGrind from "@/assets/images/mood-grind.jpg";
import moodV60 from "@/assets/images/mood-v60.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  caption: string;
  /**
   * `true` = atmospheric mood plate (no person depicted) used until the client
   * supplies real photography for that discipline. Captions surface this.
   */
  mood?: boolean;
};

/** Real client photography */
export const photos = {
  coverVestCut: { src: coverVestCut, alt: "Arun KC in a white shirt and black waistcoat, arms crossed, looking into the camera", caption: "Cover — tailoring study" },
  coverLinenCut: { src: coverLinenCut, alt: "Arun KC in a white linen shirt, adjusting his cuff, looking away", caption: "Linen study" },
  vest: { src: vest, alt: "Monochrome studio portrait of Arun KC in a waistcoat adjusting his cuff", caption: "Tailoring — studio, monochrome" },
  linen: { src: linen, alt: "Monochrome portrait of Arun KC in a white linen shirt", caption: "Linen study — portrait" },
  prayer: { src: prayer, alt: "Arun KC with hands together in contemplation, warm golden light and a Buddha statue behind", caption: "Stillness — study in golden light" },
  prayerBw: { src: prayerBw, alt: "Monochrome image of Arun KC with hands together in contemplation", caption: "Stillness — study in light" },
  abudhabi: { src: abudhabi, alt: "Arun KC in a knitted polo, sunglasses and cream trousers on location in Abu Dhabi", caption: "Lifestyle — on location, Abu Dhabi" },
  abudhabiBw: { src: abudhabiBw, alt: "Monochrome image of Arun KC on location in Abu Dhabi", caption: "Lifestyle — on location" },
  headshot: { src: headshot, alt: "Front-facing headshot of Arun KC in a black t-shirt", caption: "Digitals — front, natural" },
  headshotBw: { src: headshotBw, alt: "Monochrome front-facing headshot of Arun KC", caption: "Close-up — digitals" },
} satisfies Record<string, Photo>;

/** Atmospheric mood plates — replace with client photography when available */
export const moods = {
  barbell: { src: moodBarbell, alt: "Loaded barbell on a gym floor under a single hard light", caption: "Strength", mood: true },
  kettlebell: { src: moodKettlebell, alt: "Kettlebells and a jump rope on a concrete training floor", caption: "Conditioning", mood: true },
  belt: { src: moodBelt, alt: "Black Taekwondo belt resting on a folded white dobok", caption: "The black belt", mood: true },
  dojang: { src: moodDojang, alt: "Empty martial arts training hall with diagonal shafts of light", caption: "The dojang", mood: true },
  espresso: { src: moodEspresso, alt: "Espresso extracting from a bottomless portafilter into a black cup", caption: "Espresso", mood: true },
  grind: { src: moodGrind, alt: "Freshly ground coffee falling into a metal dosing cup", caption: "Grind", mood: true },
  v60: { src: moodV60, alt: "Gooseneck kettle pouring water into a V60 dripper", caption: "V60 — pour over", mood: true },
} satisfies Record<string, Photo>;

export type SheetFrame = Photo & { category: string; code: string; pick?: boolean };

export const contactSheet: SheetFrame[] = [
  { ...photos.headshot, category: "Portrait", code: "001", pick: true },
  { ...photos.linen, category: "Portrait", code: "001" },
  { ...moods.barbell, category: "Fitness", code: "002" },
  { ...moods.kettlebell, category: "Fitness", code: "002" },
  { ...moods.espresso, category: "Coffee", code: "003", pick: true },
  { ...moods.v60, category: "Coffee", code: "003" },
  { ...moods.grind, category: "Coffee", code: "003" },
  { ...photos.abudhabi, category: "Lifestyle", code: "004", pick: true },
  { ...photos.prayer, category: "Lifestyle", code: "004" },
  { ...photos.vest, category: "Fashion", code: "005", pick: true },
  { ...photos.abudhabiBw, category: "Fashion", code: "005" },
  { ...photos.prayerBw, category: "Fashion", code: "005" },
];
