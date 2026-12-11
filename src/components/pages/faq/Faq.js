import FaqHero from "@/components/website/faq/faq-hero/FaqHero";
import FaqBrowser from "@/components/website/faq/faq-browser/FaqBrowser";
import FaqCta from "@/components/website/faq/faq-cta/FaqCta";
import shared from "@/components/website/home/home-shared.module.css";

export default function Faq() {
  return (
    <div className={shared.page}>
      <FaqHero />
      <div className={shared.wrap} style={{ paddingTop: "clamp(56px, 7vw, 96px)" }}>
        <FaqBrowser />
      </div>
      <FaqCta />
    </div>
  );
}
