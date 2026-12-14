import { ServicesData, getServices } from "@/data/pages/services/ServicesData";
import { getProjectBySlug } from "@/data/pages/projects/ProjectsData";
import DetailHero from "@/components/website/shared/detail/detail-hero/DetailHero";
import NumberedCards from "@/components/website/shared/detail/numbered-cards/NumberedCards";
import CheckBand from "@/components/website/shared/detail/check-band/CheckBand";
import ProjectCards from "@/components/website/shared/detail/project-cards/ProjectCards";
import ExploreOther from "@/components/website/shared/detail/explore-other/ExploreOther";
import HomeHowItWorks from "@/components/website/home/home-how-it-works/HomeHowItWorks";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

/** /services/[slug] page: one service from ServicesData. */
export default function ServiceDetail({ service }) {
  const { labels } = ServicesData;
  // Lower-case for use mid-sentence, keeping "AI" as an acronym.
  const name = service.title.toLowerCase().replace(/\bai\b/g, "AI");

  // Related portfolio projects, in the order listed in the data file.
  const projects = (service.projects || [])
    .map((slug) => getProjectBySlug(slug))
    .filter((project) => project && !project.private);

  const others = getServices()
    .filter((item) => item.slug !== service.slug)
    .map((item) => ({ href: `/services/${item.slug}`, title: item.title }));

  return (
    <div className={shared.page}>
      <DetailHero
        crumbs={[
          { label: labels.breadcrumbHome, href: "/" },
          { label: labels.breadcrumbServices, href: "/services" },
          { label: service.title },
        ]}
        eyebrow={`${labels.eyebrow} · ${service.title}`}
        headingLead={service.headingLead}
        headingAccent={service.headingAccent}
        description={service.description}
        cta={labels.cta}
        link={{ label: labels.includedLink, href: "#included" }}
        image={service.image}
        caption={service.title}
      />
      <NumberedCards
        eyebrow={labels.signs.eyebrow}
        headingLead={labels.signs.headingLead}
        headingAccent={`${name}.`}
        items={service.signs}
      />
      <CheckBand
        id="included"
        eyebrow={labels.included.eyebrow}
        headingLead={labels.included.headingLead}
        headingAccent={`${name}.`}
        items={service.points}
      />
      <HomeHowItWorks />
      <ProjectCards
        eyebrow={labels.work.eyebrow}
        headingLead={labels.work.headingLead}
        headingAccent={labels.work.headingAccent}
        linkLabel={labels.work.linkLabel}
        projects={projects}
      />
      <ExploreOther label={labels.other.label} items={others} />
      <FinalCta />
    </div>
  );
}
