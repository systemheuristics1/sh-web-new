import HomeHero from "@/components/website/home/home-hero/HomeHero";
import HomeClients from "@/components/website/home/home-clients/HomeClients";
import HomeReview from "@/components/website/home/home-review/HomeReview";
import HomeProblems from "@/components/website/home/home-problems/HomeProblems";
import ServicesOffer from "@/components/website/services/services-offer/ServicesOffer";
import HomeOwnership from "@/components/website/home/home-ownership/HomeOwnership";
import HomeHowItWorks from "@/components/website/home/home-how-it-works/HomeHowItWorks";
import shared from "@/components/website/home/home-shared.module.css";

export default function Home() {
  return (
    <div className={shared.page}>
      <HomeHero />
      <HomeClients />
      <HomeReview />
      <HomeProblems />
      <ServicesOffer />
      <HomeOwnership />
      <HomeHowItWorks />
    </div>
  );
}
