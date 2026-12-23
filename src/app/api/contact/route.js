// POST /api/contact: the contact form. Emails the team (CONTACT_RECEIVER_EMAIL)
// through Google SMTP, then sends the sender an automatic reply.

import { sendMail } from "../../../utils/email/mailer";
import { checkContact } from "../../../utils/email/formRules";
import {
  clientIp,
  isRateLimited,
  isSameOrigin,
  json,
  readJson,
  verifyTurnstile,
} from "../../../utils/email/requestGuards";
import {
  contactAutoReply,
  contactNotification,
} from "../../../utils/email/templates/contactEmails";

export const runtime = "nodejs";

export async function POST(request) {
  if (!isSameOrigin(request)) return json({ ok: false, error: "Not allowed." }, 403);

  const ip = clientIp(request);
  if (isRateLimited(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 })) {
    return json(
      { ok: false, error: "Too many messages. Please try again in a few minutes." },
      429,
    );
  }

  const body = await readJson(request);
  if (!body) return json({ ok: false, error: "Invalid request." }, 400);

  const { fields, errors } = checkContact(body);
  if (Object.keys(errors).length) {
    return json({ ok: false, error: "Please fix the errors in the form.", errors }, 400);
  }

  if (!(await verifyTurnstile(body.token, ip))) {
    return json({ ok: false, error: "Please verify that you are a human." }, 403);
  }

  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  const fromName = process.env.CONTACT_FROM_NAME;
  if (!receiver) {
    console.error("Contact form: CONTACT_RECEIVER_EMAIL is not set.");
    return json({ ok: false, error: "Failed to send message. Try again." }, 500);
  }

  try {
    await sendMail({
      fromName,
      to: receiver,
      replyTo: { name: fields.name, address: fields.email },
      ...contactNotification(fields),
    });
  } catch (error) {
    console.error("Contact form: sending to the team failed.", error);
    return json({ ok: false, error: "Failed to send message. Try again." }, 500);
  }

  // The team has the message; a failed auto-reply doesn't fail the form
  try {
    await sendMail({
      fromName,
      to: { name: fields.name, address: fields.email },
      replyTo: receiver,
      ...contactAutoReply({
        name: fields.name,
        interest: fields.interest,
        bookingUrl: process.env.BOOKING_CALENDAR_LINK,
      }),
    });
  } catch (error) {
    console.error("Contact form: auto-reply failed.", error);
  }

  return json({ ok: true });
}
