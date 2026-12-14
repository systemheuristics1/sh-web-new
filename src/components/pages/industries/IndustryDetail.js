import {
  IndustriesData,
  getIndustries,
} from "@/data/pages/industries/IndustriesData";
import { getProjectsByIndustry } from "@/data/pages/projects/ProjectsData";
import DetailHero from "@/components/website/shared/detail/detail-hero/DetailHero";
import NumberedCards from "@/components/website/shared/detail/numbered-cards/NumberedCards";
import CheckBand from "@/components/website/shared/detail/check-band/CheckBand";
import ProjectCards from "@/components/website/shared/detail/project-cards/ProjectCards";
import ExploreOther from "@/components/website/shared/detail/explore-other/ExploreOther";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

/** /industries/[slug] page: one industry from IndustriesData. */
export default function IndustryDetail({ industry }) {
  const { labels } = IndustriesData;
  const name = industry.title.toLowerCase();
  const projects = getProjectsByIndustry(industry.slug).filter(
    (p) => !p.private,
  );
  const others = getIndustries()
    .filter((item) => item.slug !== industry.slug)
    .map((item) => ({ href: `/industries/${item.slug}`, title: item.title }));

  return (
    <div className={shared.page}>
      <DetailHero
        crumbs={[
          { label: labels.breadcrumbHome, href: "/" },
          { label: labels.breadcrumbIndustries, href: "/industries" },
          { label: industry.title },
        ]}
        eyebrow={`${labels.eyebrow} · ${industry.title}`}
        headingLead={industry.headingLead}
        headingAccent={industry.headingAccent}
        description={industry.description}
        cta={labels.cta}
        link={{ label: labels.workLink, href: "#work" }}
        image={industry.image}
        caption={industry.caption}
      />
      <NumberedCards
        eyebrow={labels.challenges.eyebrow}
        headingLead={labels.challenges.headingLead}
        headingAccent={name}
        headingTail={labels.challenges.headingTail}
        items={industry.challenges}
      />
      <CheckBand
        eyebrow={labels.capabilities.eyebrow}
        headingLead={labels.capabilities.headingLead}
        headingAccent={name}
        headingTail={labels.capabilities.headingTail}
        items={industry.capabilities}
      />
      <ProjectCards
        eyebrow={labels.work.eyebrow}
        headingLead={`${labels.work.headingLead} ${name}`}
        headingAccent={labels.work.headingAccent}
        linkLabel={labels.work.linkLabel}
        projects={projects}
      />
      <ExploreOther label={labels.other.label} items={others} />
      <FinalCta />
    </div>
  );
}
