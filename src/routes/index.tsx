import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { StoryPixorra } from "@/components/site/StoryPixorra";
import { WorkShowcase } from "@/components/site/WorkShowcase";
import { PricingKree8 } from "@/components/site/PricingKree8";
import { FinalNote } from "@/components/site/FinalNote";
import { HeroKree8 } from "@/components/site/HeroKree8";
import { ServicesScroll } from "@/components/site/ServicesScroll";
import { ProcessFlow } from "@/components/site/ProcessFlow";
import { ReviewsWindows } from "@/components/site/ReviewsWindows";
import { DreamNotes } from "@/components/site/DreamNotes";
import { Marquee } from "@/components/site/Marquee";
import { PlayAndCares } from "@/components/site/PlayAndCares";

import { FAQCompact } from "@/components/site/FAQCompact";
import { TrustedBy } from "@/components/site/TrustedBy";
import { FooterKree8 } from "@/components/site/FooterKree8";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { SummerSale } from "@/components/site/SummerSale";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Pixorra Studio | Websites, WhatsApp AI & Google Maps for local businesses" },
      {
        name: "description",
        content:
          "Websites that book customers, WhatsApp AI that replies in seconds and Google Maps setup for cafés, clinics, gyms, salons and shops. Built in Kolkata. Free demo in 48 hours, live in 7–10 days.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pixorra.studio" },
      {
        property: "og:title",
        content: "Pixorra Studio | Websites, WhatsApp AI & Google Maps for local businesses",
      },
      {
        property: "og:description",
        content:
          "Websites that book customers, WhatsApp AI that replies in seconds and Google Maps setup for cafés, clinics, gyms, salons and shops. Built in Kolkata. Free demo in 48 hours, live in 7–10 days.",
      },
      { property: "og:image", content: "https://www.pixorra.studio/pixorra-mark.png" },
      { property: "og:image:alt", content: "Pixorra Studio logo mark" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Pixorra Studio | Websites, WhatsApp AI & Google Maps for local businesses",
      },
      {
        name: "twitter:description",
        content:
          "Websites that book customers, WhatsApp AI that replies in seconds and Google Maps setup for cafés, clinics, gyms, salons and shops. Built in Kolkata. Free demo in 48 hours, live in 7–10 days.",
      },
      { name: "twitter:image", content: "https://www.pixorra.studio/pixorra-mark.png" },
      { name: "twitter:image:alt", content: "Pixorra Studio logo mark" },
    ],
    links: [{ rel: "canonical", href: "https://www.pixorra.studio" }],
  }),
});

function Index() {
  useReveal();
  return (
    <SiteShell>
      <main className="relative text-ink">
        <HeroKree8 />
        <Marquee />
        <StoryPixorra />
        <DreamNotes />
        <WorkShowcase />
        <ServicesScroll />
        <ProcessFlow />
        <PricingKree8 />
        <ReviewsWindows />
        <PlayAndCares />
        <FAQCompact />
        <TrustedBy />
        <FinalNote />
        <FooterKree8 />
        <FloatingWhatsApp />
        <SummerSale />
      </main>
    </SiteShell>
  );
}
