import FaqHero from "@/components/website/faq/faq-hero/FaqHero";
import FaqBrowser from "@/components/website/faq/faq-browser/FaqBrowser";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

export default function Faq() {
  return (
    <div className={shared.page}>
      <FaqHero />
      <div className={shared.wrap} style={{ paddingTop: "clamp(56px, 7vw, 96px)" }}>
        <FaqBrowser />
      </div>
      <FinalCta />
    </div>
  );
}
