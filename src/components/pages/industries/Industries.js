import {
  IndustriesData,
  getIndustries,
} from "@/data/pages/industries/IndustriesData";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import PageHero from "@/components/website/shared/page-hero/PageHero";
import IndustriesShowcase from "@/components/website/industries/industries-showcase/IndustriesShowcase";
import HomeHowItWorks from "@/components/website/home/home-how-it-works/HomeHowItWorks";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

/** /industries page: hero, one row per industry, how it works, CTA. */
export default function Industries() {
  const { labels } = IndustriesData;
  const { industries } = HomeLandingData;

  return (
    <div className={shared.page}>
      <PageHero
        crumbs={[
          { label: labels.breadcrumbHome, href: "/" },
          { label: labels.breadcrumbIndustries },
        ]}
        eyebrow={industries.eyebrow}
        headingLead={industries.headingLead}
        headingAccent={industries.headingAccent}
        description={industries.description}
        navLabel={labels.overview.navLabel}
        links={getIndustries().map((item) => ({
          href: `/industries/${item.slug}`,
          label: item.title,
        }))}
      />
      <IndustriesShowcase />
      <HomeHowItWorks />
      <FinalCta />
    </div>
  );
}
