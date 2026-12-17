import { Constants } from "../../../utils/global/Constants";
import { BOOKING_URL } from "../home/HomeLandingData";

export const ContactPageData = {
  hero: {
    title: `Transform Your Vision into Reality with ${Constants?.company?.name.toUpperCase()}!`,
    description: `Partner with us to unlock innovative solutions tailored to elevate your business. Whether it’s leveraging cutting-edge technologies or strategic insights, we ensure you stay ahead of the curve. Let’s build something extraordinary together!`,
    bannerImage: `/images/pages/contact/hero/contact-hero.svg`,
  },
  contactSection: {
    intro: { title: `Let's discuss something COOL together` },
    interests: [
      `Machine Learning`,
      `Gen AI`,
      `Data Analytics`,
      `Graphic Design`,
      `LLM`,
      `Other`,
    ],

    contactInfo: [
      {
        type: `email`,
        title: `Email`,
        subtitle: `Our friendly team is here to help.`,
        value: Constants?.company?.email,
      },
      {
        type: `office`,
        title: `Office`,
        subtitle: `Come say hello to our office HQ.`,
        value: Constants?.company?.address,
      },
      {
        type: `phone`,
        title: `Phone`,
        subtitle: Constants?.company?.timings,
        value: Constants?.company?.contactNo,
      },
    ],
  },
  consultationSection: {
    title: `Get Your Free Consultation Today!`,
    description: `${Constants?.company?.name} will empower your business by leveraging cutting-edge technology and innovative strategies to outperform your competition.`,
    contacts: {
      phone: Constants?.company?.contactNo,
      email: Constants?.company?.email,
      address: Constants?.company?.address,
    },
  },

  // Contact page (redesign). The keys above are the previous design's; the
  // contact form on the Portfolio page still uses contactSection.
  page: {
    hero: {
      eyebrow: "Contact",
      headingLead: "Tell us what's",
      headingAccent: "on your plate.",
      description:
        "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
    },

    form: {
      title: "Send us a message",
      text: "A few lines is enough: what's slow, broken, or missing.",
      interestsLabel: "I'm interested in",
      // Sent with the message as "selectedInterest"
      interests: [
        `Tech review`,
        `Running what we have`,
        `Automation`,
        `AI agents`,
        `Custom software`,
        `Other`,
      ],
      submit: "Send message",
      sending: "Sending...",
    },

    direct: {
      title: "Reach us directly",
      items: [
        {
          icon: "mail",
          label: "Email",
          note: "Our team is here to help.",
          value: Constants?.company?.email,
        },
        {
          icon: "phone",
          label: "Phone",
          note: Constants?.company?.timings,
          value: Constants?.company?.contactNo,
        },
        {
          icon: "pin",
          label: "Office",
          note: "Come say hello at our office.",
          value: Constants?.company?.address,
        },
      ],
      socials: [
        { label: "LinkedIn", href: Constants?.socials?.linkedin },
        { label: "Facebook", href: Constants?.socials?.facebook },
        { label: "Instagram", href: Constants?.socials?.instagram },
        { label: "WhatsApp", href: Constants?.socials?.whatsapp },
      ],
    },

    call: {
      title: "Prefer to talk?",
      text: "Book a 15-minute intro. No pitch, just answers.",
      cta: {
        label: "Book a 15-minute intro",
        href: BOOKING_URL,
      },
    },

    next: {
      title: "What happens next",
      steps: [
        {
          title: "You tell us what's going on",
          text: "What's slow, broken, or missing, in your own words.",
        },
        {
          title: "We talk it through",
          text: "On a short call, we explain how we work.",
        },
        {
          title: "We suggest the next step",
          text: "Often a tech review: your written plan in 5 working days.",
        },
      ],
    },
  },
};
