// Privacy policy page (redesign): the shared legal layout (LegalPage) filled
// from data/pages/privacy-policy/PrivacyPolicyData.jsx.
import { PrivacyPolicyData } from "../../../data/pages/privacy-policy/PrivacyPolicyData";
import LegalPage from "../legal/LegalPage";

const PrivacyPolicyMain = () => {
  const d = PrivacyPolicyData;

  const sections = [
    d.introduction,
    d.informationWeCollect,
    d.howWeUseInformation,
    d.dataSharing,
    d.dataRetention,
    d.dataSecurity,
    d.userRights,
    d.thirdPartyLinks,
    d.childrenPrivacy,
    d.policyUpdates,
    d.thirdPartyTracking,
  ].map((s) => ({
    heading: s.heading,
    text: s.content,
    subsections: s.sections?.map((sub) => ({
      title: sub.title,
      text: sub.description,
    })),
    list: s.purposes || s.rights,
    note: s.note,
  }));

  return (
    <LegalPage
      idPrefix="privacy"
      {...d.hero}
      updated={d.meta.lastUpdated}
      sections={sections}
      contact={{
        heading: d.contactInformation.heading,
        text: d.contactInformation.content,
        email: d.contactInformation.details.email,
        address: d.contactInformation.details.address,
      }}
      related={{
        label: "Read our terms & conditions",
        href: "/terms-and-conditions",
      }}
    />
  );
};

export default PrivacyPolicyMain;
