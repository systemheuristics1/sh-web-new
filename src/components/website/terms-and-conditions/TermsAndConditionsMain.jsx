// Terms & conditions page (redesign): the shared legal layout (LegalPage)
// filled from data/pages/terms-and-conditions/TermsAndConditionsData.jsx.
import { TermsAndConditionsData } from "../../../data/pages/terms-and-conditions/TermsAndConditionsData";
import LegalPage from "../legal/LegalPage";

const TermsConditionsMain = () => {
  const d = TermsAndConditionsData;

  const sections = [
    d.introduction,
    d.acceptanceOfTerms,
    d.services,
    d.userResponsibilities,
    d.intellectualProperty,
    d.prohibitedActivities,
    d.payments,
    d.limitationOfLiability,
    d.indemnification,
    d.termination,
    d.governingLaw,
    d.changesToTerms,
  ].map((s) => ({
    heading: s.heading,
    text: s.content,
    list: s.responsibilities || s.activities,
  }));

  return (
    <LegalPage
      idPrefix="terms"
      {...d.hero}
      updated={d.meta.lastUpdated}
      sections={sections}
      contact={{
        heading: d.contactInformation.heading,
        text: d.contactInformation.content,
        email: d.contactInformation.details.email,
        address: d.contactInformation.details.address,
      }}
      related={{ label: "Read our privacy policy", href: "/privacy-policy" }}
    />
  );
};

export default TermsConditionsMain;
