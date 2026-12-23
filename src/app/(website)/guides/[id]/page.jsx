import { notFound } from "next/navigation";
import GuideDetails from "@/page-files/guides/GuideDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import { Guides, findGuide } from "@/data/pages/guides/GuidesData";

export function generateStaticParams() {
  return Guides.map((guide) => ({ id: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/guides/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!findGuide(id)) notFound();

  return (
    <>
      <StructuredData path={`/guides/${id}`} />
      <GuideDetails id={id} />
    </>
  );
}
