// Emails for the footer newsletter: a note to the team about the new
// subscriber, and the welcome email to the subscriber.

import {
  button,
  detailsTable,
  emailLayout,
  escapeHtml,
  formatDate,
  mailtoLink,
  paragraph,
  signOff,
  steps,
  SITE_URL,
} from "./layout";

/** To the team (CONTACT_RECEIVER_EMAIL): keep this address on the list */
export const newsletterNotification = ({ email, sentAt = new Date() }) => ({
  subject: `New newsletter subscriber: ${email}`,
  html: emailLayout({
    preheader: `${email} subscribed to the newsletter.`,
    eyebrow: "Newsletter",
    heading: ["New newsletter", "subscriber."],
    body: `${paragraph("Someone subscribed through the newsletter form in the website footer. Add them to the mailing list.")}
${detailsTable([
  ["Email", mailtoLink(email)],
  ["Subscribed", escapeHtml(formatDate(sentAt))],
])}`,
    footer: `<p style="margin:0;">Sent from the newsletter form at ${SITE_URL}</p>`,
  }),
  text: `New newsletter subscriber

Email: ${email}
Subscribed: ${formatDate(sentAt)}

Add them to the mailing list.`,
});

/** To the subscriber */
export const newsletterWelcome = ({ bookingUrl }) => ({
  subject: "You're subscribed to System Heuristics updates",
  html: emailLayout({
    preheader: "Thanks for subscribing. Here's what to expect.",
    eyebrow: "Newsletter",
    heading: ["You're subscribed.", "Thanks for joining us."],
    body: `${paragraph("Thanks for subscribing to updates from System Heuristics. Here's what you'll get:")}
${steps([
  "Product updates: what we're building and shipping.",
  "AI insights: practical ways businesses are using AI, without the hype.",
  "Company news, now and then. We won't fill your inbox.",
])}
${paragraph("Have something on your plate already? We take over the software your business runs on, and build the tools, automations and AI systems you need next.")}
${button("See what we do", `${SITE_URL}/what-we-do`)}
${bookingUrl ? paragraph(`Or <a href="${escapeHtml(bookingUrl)}" target="_blank" style="color:#00213a;font-weight:700;">book a 15-minute intro</a> with the team.`) : ""}
${signOff()}`,
    footer: `<p style="margin:0;">You're getting this because this address was subscribed on our website. To stop getting our emails, just reply with "unsubscribe".</p>`,
  }),
  text: `You're subscribed. Thanks for joining us.

Thanks for subscribing to updates from System Heuristics. Here's what you'll get:
1. Product updates: what we're building and shipping.
2. AI insights: practical ways businesses are using AI, without the hype.
3. Company news, now and then. We won't fill your inbox.

See what we do: ${SITE_URL}/what-we-do
${bookingUrl ? `Book a 15-minute intro: ${bookingUrl}\n` : ""}
Thanks,
The System Heuristics team

You're getting this because this address was subscribed on our website. To stop getting our emails, just reply with "unsubscribe".`,
});
