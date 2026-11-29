import { Cursor } from "@/components/chrome/Cursor";
import { FloatingWhatsApp } from "@/components/chrome/FloatingWhatsApp";
import { Nav } from "@/components/chrome/Nav";
import { Preloader } from "@/components/chrome/Preloader";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { AppProviders } from "@/components/providers/AppProviders";
import { Coffee } from "@/components/sections/Coffee";
import { ContactSheet } from "@/components/sections/ContactSheet";
import { CoverStory } from "@/components/sections/CoverStory";
import { Experience } from "@/components/sections/Experience";
import { FinalCover } from "@/components/sections/FinalCover";
import { Fitness } from "@/components/sections/Fitness";
import { FiveWorlds } from "@/components/sections/FiveWorlds";
import { Hero } from "@/components/sections/Hero";
import { MartialArts } from "@/components/sections/MartialArts";
import { ModelPortfolio } from "@/components/sections/ModelPortfolio";
import { NextIssue } from "@/components/sections/NextIssue";
import { Profile } from "@/components/sections/Profile";
import { Proof } from "@/components/sections/Proof";
import { Showreel } from "@/components/sections/Showreel";
import { socialLinks } from "@/lib/social";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arun KC",
  jobTitle: ["Actor", "Model", "Fitness Trainer", "Martial Artist", "Professional Barista", "Creator"],
  address: { "@type": "PostalAddress", addressLocality: "Abu Dhabi", addressCountry: "AE" },
  height: "177 cm",
  telephone: "+971521581882",
  sameAs: socialLinks.filter((s) => s.id !== "whatsapp").map((s) => s.url),
};

export default function Home() {
  return (
    <AppProviders>
      <a
        href="#identity"
        className="meta sr-only fixed left-4 top-4 z-[300] bg-bone px-4 py-3 text-ink focus:not-sr-only"
      >
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <Nav />
      <Cursor />
      <FloatingWhatsApp />
      <div className="grain" aria-hidden />
      <main>
        <Hero />
        <CoverStory />
        <Profile />
        <FiveWorlds />
        <ModelPortfolio />
        <Fitness />
        <MartialArts />
        <Coffee />
        <Experience />
        <Proof />
        <ContactSheet />
        <Showreel />
        <NextIssue />
        <FinalCover />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </AppProviders>
  );
}
