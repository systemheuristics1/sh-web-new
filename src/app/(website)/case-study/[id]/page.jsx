import { notFound } from "next/navigation";
import ProjectDetails from "@/page-files/case-study/project-details/ProjectDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import { getCaseStudy } from "@/data/pages/portfolio/CaseStudyDetailData";
import { PortfolioData } from "@/data/pages/portfolio/PortfolioData";

export function generateStaticParams() {
  return (PortfolioData.projectsSection || [])
    .filter((project) => getCaseStudy(project.id))
    .map((project) => ({ id: String(project.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/case-study/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!getCaseStudy(id)) notFound();

  return (
    <>
      <StructuredData path={`/case-study/${id}`} />
      <ProjectDetails />
    </>
  );
}
