import { notFound } from "next/navigation";
import MediaDetails from "@/page-files/media/media-details/MediaDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import { MediaData } from "@/data/pages/media/MediaData";

const findMedia = (id) =>
  (MediaData.mediaItems || []).find((item) => item.id === Number(id));

export function generateStaticParams() {
  return (MediaData.mediaItems || []).map((item) => ({ id: String(item.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/media/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!findMedia(id)) notFound();

  return (
    <>
      <StructuredData path={`/media/${id}`} />
      <MediaDetails />
    </>
  );
}
