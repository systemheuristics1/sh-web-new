// Careers page (redesign). Same look as the home and topic pages.
// Copy: data/pages/careers/CareersData.jsx (CareersPageData); the open roles
// come from careers.jobData in the same file. The hero/, categories-section/
// and resume-section/ folders are the previous design's, no longer shown here.
import { useState } from "react";
import { CareersPageData } from "../../../data/pages/careers/CareersData";
import shared from "../home/home-shared.module.css";
import { TopicCards } from "../topics/TopicSections";
import {
  CareerResume,
  CareerRoles,
  CareersHero,
} from "./landing/CareersSections";

const CareersMain = () => {
  const data = CareersPageData;
  // Shared by the hero's team rows and the filter chips above the roles
  const [filter, setFilter] = useState(data.roles.filters[0]?.id || "All");

  return (
    <div className={shared.page}>
      <CareersHero data={data.hero} roles={data.roles} onPick={setFilter} />
      <TopicCards id="why" data={data.perks} />
      <CareerRoles
        id="roles"
        data={data.roles}
        labels={data.dialog}
        filter={filter}
        setFilter={setFilter}
      />
      <CareerResume id="resume" data={data.resume} />
    </div>
  );
};

export default CareersMain;
