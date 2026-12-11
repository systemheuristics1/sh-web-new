import ServicesOffer from "@/components/website/services/services-offer/ServicesOffer";
import shared from "@/components/website/home/home-shared.module.css";

export default function Services() {
  return (
    <div className={shared.page}>
      <ServicesOffer />
    </div>
  );
}
