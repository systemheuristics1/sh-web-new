import {
  Linkedin,
  Facebook,
  Phone,
  Mail,
  MapPin,
  Instagram,
} from "lucide-react";
import { Constants } from "../../../utils/global/Constants";
import { HomeLandingData } from "../../pages/home/HomeLandingData";
export const FooterData = {
  tagline:
    "Our mission is to leverage technical expertise and industry insight to craft custom software solutions that help clients thrive in a complex digital landscape.",
  // SH Media (/media) and Careers (/careers) are left out on purpose; the
  // pages still work by URL
  usefulLinks: [
    { name: "Home", href: "/" },
    { name: "What We Do", href: "/what-we-do" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Case Studies", href: "/case-study" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Ownership & Security", href: "/ownership-security" },
    { name: "Tech Review", href: "/tech-review" },
    { name: "About", href: "/about-us" },
    // { name: "Careers", href: "/careers" },
    { name: "FAQ", href: "/faq" },
    { name: "Guides", href: "/guides" },
    { name: "Contact", href: "/contact" },
  ],
  // The services on the Services page, in the same order (from the home
  // page data), so a service added or renamed there shows here too
  servicesLinks: HomeLandingData.services.items.map((item) => ({
    name: item.title,
    href: `/services/${item.slug}`,
  })),
  contactLinks: [
    { icon: Phone, text: Constants?.company?.contactNo },
    { icon: Mail, text: Constants?.company?.email },
    { icon: MapPin, text: Constants?.company?.address },
  ],
  socialLinks: [
    { Icon: Phone, href: Constants?.socials?.whatsapp },
    { Icon: Linkedin, href: Constants?.socials?.linkedin },
    { Icon: Facebook, href: Constants?.socials?.facebook },
    { Icon: Instagram, href: Constants?.socials?.instagram },
  ],
  bottomLinks: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms and Conditions", href: "/terms-and-conditions" },
  ],
};
