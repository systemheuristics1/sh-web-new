import { ServicesData } from "@/data/pages/services/ServicesData";
import PageHero from "@/components/website/shared/page-hero/PageHero";
import ServicesList from "@/components/website/services/services-list/ServicesList";
import ServicesOffer from "@/components/website/services/services-offer/ServicesOffer";
import HomeHowItWorks from "@/components/website/home/home-how-it-works/HomeHowItWorks";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

/** /services page: hero, service cards, what we do, how it works, CTA. */
export default function Services() {
  const { section, labels, items } = ServicesData;

  return (
    <div className={shared.page}>
      <PageHero
        crumbs={[
          { label: labels.breadcrumbHome, href: "/" },
          { label: labels.breadcrumbServices },
        ]}
        eyebrow={section.eyebrow}
        headingLead={section.headingLead}
        headingAccent={section.headingAccent}
        description={section.description}
        navLabel={labels.overview.navLabel}
        links={items.map((item) => ({
          href: `/services/${item.slug}`,
          label: item.title,
        }))}
      />
      <ServicesList head={false} />
      <ServicesOffer />
      <HomeHowItWorks />
      <FinalCta />
    </div>
  );
}
