// POST /api/newsletter: the footer newsletter form. Tells the team
// (CONTACT_RECEIVER_EMAIL) about the new subscriber through Google SMTP, then
// sends the subscriber a welcome email.

import { sendMail } from "../../../utils/email/mailer";
import { isEmail } from "../../../utils/email/formRules";
import {
  clientIp,
  isRateLimited,
  isSameOrigin,
  json,
  readJson,
} from "../../../utils/email/requestGuards";
import {
  newsletterNotification,
  newsletterWelcome,
} from "../../../utils/email/templates/newsletterEmails";

export const runtime = "nodejs";

export async function POST(request) {
  if (!isSameOrigin(request)) return json({ ok: false, error: "Not allowed." }, 403);

  const ip = clientIp(request);
  if (isRateLimited(`newsletter:${ip}`, { limit: 3, windowMs: 60 * 60 * 1000 })) {
    return json(
      { ok: false, error: "Too many attempts. Please try again later." },
      429,
    );
  }

  const body = await readJson(request, 2000);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!isEmail(email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }

  // The same address once per day is enough (no repeat welcome emails)
  if (isRateLimited(`newsletter-email:${email.toLowerCase()}`, { limit: 1, windowMs: 24 * 60 * 60 * 1000 })) {
    return json({ ok: true });
  }

  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  const fromName = process.env.CONTACT_FROM_NAME;
  if (!receiver) {
    console.error("Newsletter: CONTACT_RECEIVER_EMAIL is not set.");
    return json({ ok: false, error: "Subscription failed. Please try again." }, 500);
  }

  try {
    await sendMail({
      fromName,
      to: receiver,
      replyTo: email,
      ...newsletterNotification({ email }),
    });
  } catch (error) {
    console.error("Newsletter: sending to the team failed.", error);
    return json({ ok: false, error: "Subscription failed. Please try again." }, 500);
  }

  try {
    await sendMail({
      fromName,
      to: email,
      replyTo: receiver,
      ...newsletterWelcome({ bookingUrl: process.env.BOOKING_CALENDAR_LINK }),
    });
  } catch (error) {
    console.error("Newsletter: welcome email failed.", error);
  }

  return json({ ok: true });
}
