"use client";

import GuideMain from "../../components/website/guides/GuideMain";
import { findGuide } from "../../data/pages/guides/GuidesData";

// A guide page; unknown slugs are sent to the 404 page by the route
// (app/(website)/guides/[id]/page.jsx).
const GuideDetails = ({ id }) => {
  return <GuideMain guide={findGuide(id)} />;
};

export default GuideDetails;
