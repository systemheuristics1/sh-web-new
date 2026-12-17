// About page (redesign). Same look as the home and topic pages.
// Copy: data/pages/about-us/AboutUsData.jsx (AboutPageData); the closing call
// to action is the home page section. The folders next to landing/ are the
// previous design's sections, no longer shown here.
import { AboutPageData } from "../../../data/pages/about-us/AboutUsData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import shared from "../home/home-shared.module.css";
import { TopicCards, TopicHero } from "../topics/TopicSections";
import {
  AboutPeople,
  AboutStats,
  AboutWho,
  AboutWhy,
} from "./landing/AboutSections";

const AboutUsMain = () => {
  const data = AboutPageData;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <AboutStats data={data.stats} />
      <AboutWho id="who" data={data.who} />
      <AboutPeople id="team" data={data.people} />
      <TopicCards id="principles" data={data.principles} />
      <AboutWhy id="why" data={data.why} />
      <HomeFinalCta />
    </div>
  );
};

export default AboutUsMain;
