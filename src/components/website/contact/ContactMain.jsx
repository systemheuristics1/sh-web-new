// Contact page (redesign). Same look as the home and topic pages.
// Copy: data/pages/contact/ContactPageData.jsx (page). The hero/ and
// consultation-section/ folders are the previous design's, no longer shown
// here; contact-form/ is still used by the Portfolio page, and its sending
// and captcha code by this page's form.
import { ContactPageData } from "../../../data/pages/contact/ContactPageData";
import shared from "../home/home-shared.module.css";
import { TopicHero } from "../topics/TopicSections";
import { ContactBody } from "./landing/ContactSections";

const ContactMain = () => {
  const data = ContactPageData.page;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} compact />
      <ContactBody data={data} />
    </div>
  );
};

export default ContactMain;
