import HomeHero from "@/components/website/home/home-hero/HomeHero";
import HomeClients from "@/components/website/home/home-clients/HomeClients";
import HomeReview from "@/components/website/home/home-review/HomeReview";
import HomeProblems from "@/components/website/home/home-problems/HomeProblems";
import ServicesOffer from "@/components/website/services/services-offer/ServicesOffer";
// import ServicesList from "@/components/website/services/services-list/ServicesList";
import HomeIndustries from "@/components/website/home/home-industries/HomeIndustries";
import HomeOwnership from "@/components/website/home/home-ownership/HomeOwnership";
import HomeHowItWorks from "@/components/website/home/home-how-it-works/HomeHowItWorks";
import HomeResults from "@/components/website/home/home-results/HomeResults";
import HomeTeam from "@/components/website/home/home-team/HomeTeam";
import HomeFaq from "@/components/website/home/home-faq/HomeFaq";
import FinalCta from "@/components/website/shared/final-cta/FinalCta";
import shared from "@/components/website/home/home-shared.module.css";

export default function Home() {
  return (
    <div className={shared.page}>
      <HomeHero />
      <HomeClients />
      <HomeReview />
      <HomeProblems />
      <ServicesOffer />
      {/* Services section hidden for now — re-enable with the import above */}
      {/* <ServicesList /> */}
      <HomeIndustries />
      <HomeOwnership />
      <HomeHowItWorks />
      <HomeResults />
      <HomeTeam />
      <HomeFaq />
      <FinalCta />
    </div>
  );
}
