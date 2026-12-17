import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import HomeServices from "../../home/home-services/HomeServices";
import shared from "../../home/home-shared.module.css";
import ServicesPractice from "./ServicesPractice";
import styles from "./services-landing.module.css";

/* Build: the service cards (shared with the home page), then examples of
   finished work, one at a time, on a navy blueprint panel */
export default function ServicesBuild() {
  const { build } = ServicesLandingData;

  return (
    <>
      <section id="build" className={`${shared.wrap} ${shared.sec}`}>
        <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
          <Eyebrow>{build.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {build.headingLead}{" "}
            <span className={shared.accent}>{build.headingAccent}</span>
          </h2>
          <p className={`${shared.muted} ${styles.lead}`}>
            {build.description}
          </p>
        </Reveal>
      </section>

      <HomeServices head={false} />

      <ServicesPractice />
    </>
  );
}
