// Emails for the contact form: the message for the team, and the automatic
// reply to the person who sent it.

import {
  button,
  detailsTable,
  emailLayout,
  escapeHtml,
  firstName,
  formatDate,
  mailtoLink,
  multiline,
  paragraph,
  signOff,
  steps,
  SITE_URL,
} from "./layout";

/** To the team (CONTACT_RECEIVER_EMAIL); replying answers the sender */
export const contactNotification = ({ name, email, interest, message, sentAt = new Date() }) => ({
  subject: `New message from ${name}${interest ? ` (${interest})` : ""}`,
  html: emailLayout({
    preheader: `${name} sent a message through the contact form.`,
    eyebrow: "Contact form",
    heading: ["New message from", name],
    body: `${paragraph("Someone has sent a message through the website. Reply to this email to answer them directly.")}
${detailsTable([
  ["Name", escapeHtml(name)],
  ["Email", mailtoLink(email)],
  ["Interest", escapeHtml(interest)],
  ["Message", multiline(message)],
  ["Sent", escapeHtml(formatDate(sentAt))],
])}
${button(`Reply to ${firstName(name)}`, `mailto:${email}`)}`,
    footer: `<p style="margin:0;">Sent from the contact form at ${SITE_URL}/contact</p>`,
  }),
  text: `New message from the contact form

Name: ${name}
Email: ${email}
Interest: ${interest || "-"}
Sent: ${formatDate(sentAt)}

Message:
${message}

Reply to this email to answer ${firstName(name)} directly.`,
});

/**
 * To the sender. It doesn't repeat their message, so the form can't be used
 * to send someone else an email with text of the sender's choosing.
 */
export const contactAutoReply = ({ name, interest, bookingUrl }) => ({
  subject: "Thanks for getting in touch with System Heuristics",
  html: emailLayout({
    preheader: "We've got your message. Here's what happens next.",
    eyebrow: "Message received",
    heading: [`Thanks, ${firstName(name)}.`, "We've got your message."],
    body: `${paragraph(
      `Thanks for reaching out${interest ? ` about <strong style="color:#00213a;">${escapeHtml(interest)}</strong>` : ""}. A real person on our team will read it and get back to you at this email address.`,
    )}
${paragraph("<strong style=\"color:#00213a;\">What happens next</strong>")}
${steps([
  "We read your message and look at what you've described.",
  "We reply with any questions, or a suggested next step, in plain English.",
  "If it's a fit, we set up a short call. No pressure and no jargon.",
])}
${
  bookingUrl
    ? `${paragraph("Prefer to talk it through? Pick a time that suits you:")}
${button("Book a 15-minute intro", bookingUrl)}`
    : ""
}
${signOff()}`,
    footer: `<p style="margin:0;">You're getting this because you sent a message through our website. If that wasn't you, you can ignore this email.</p>`,
  }),
  text: `Thanks, ${firstName(name)}. We've got your message.

Thanks for reaching out${interest ? ` about ${interest}` : ""}. A real person on our team will read it and get back to you at this email address.

What happens next
1. We read your message and look at what you've described.
2. We reply with any questions, or a suggested next step, in plain English.
3. If it's a fit, we set up a short call. No pressure and no jargon.
${bookingUrl ? `\nPrefer to talk it through? Book a 15-minute intro: ${bookingUrl}\n` : ""}
Thanks,
The System Heuristics team
${SITE_URL}

You're getting this because you sent a message through our website. If that wasn't you, you can ignore this email.`,
});
