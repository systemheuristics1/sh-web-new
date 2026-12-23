// Sends email through Google SMTP (Gmail with an app password).
// Server only: SMTP settings come from the environment (see .env.example).

import "server-only";
import nodemailer from "nodemailer";

let transport;

const getTransport = () => {
  if (transport) return transport;

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_APP_PASSWORD } =
    process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_APP_PASSWORD) {
    throw new Error("SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_APP_PASSWORD).");
  }

  transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: String(SMTP_SECURE).toLowerCase() !== "false",
    auth: {
      user: SMTP_USER,
      // Google shows app passwords in groups of four; the spaces aren't part of it
      pass: SMTP_APP_PASSWORD.replace(/\s+/g, ""),
    },
  });
  return transport;
};

// Header values: one line, limited length
const oneLine = (value = "", max = 200) =>
  String(value).replace(/[\r\n]+/g, " ").trim().slice(0, max);

/**
 * Send one email. `fromName` is the sender name shown to the reader; the
 * address is always SMTP_USER (Gmail only sends as the signed-in account).
 */
export const sendMail = ({ fromName, to, replyTo, subject, html, text }) =>
  getTransport().sendMail({
    from: { name: oneLine(fromName || "System Heuristics", 80), address: process.env.SMTP_USER },
    to,
    replyTo,
    subject: oneLine(subject),
    html,
    text,
  });
