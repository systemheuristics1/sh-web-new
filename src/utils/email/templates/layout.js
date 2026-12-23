// Shared look for every email the site sends: the site's colours (navy,
// saffron, light blue-grey) and font, in table layout with inline styles so
// it holds up in Gmail, Outlook and Apple Mail.

export const SITE_URL = "https://www.systemheuristics.com";
const LOGO_URL = `${SITE_URL}/favicon/apple-touch-icon.png`;

const C = {
  page: "#eef2f8",
  card: "#ffffff",
  navy: "#00213a",
  primary: "#f2b705",
  primaryLight: "#fff4cc",
  muted: "#5b6b7b",
  line: "#dde4ee",
};
const FONT = "'Quicksand', 'Segoe UI', Helvetica, Arial, sans-serif";

/** Escape text from a form before it goes into HTML */
export const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Escaped text with its line breaks kept */
export const multiline = (value = "") => escapeHtml(value).replace(/\r?\n/g, "<br />");

export const firstName = (name = "") => String(name).trim().split(/\s+/)[0] || "there";

export const formatDate = (date = new Date()) =>
  `${new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date)} UTC`;

export const paragraph = (html) =>
  `<p style="margin:0 0 16px;font-family:${FONT};font-size:15px;line-height:1.65;color:${C.muted};">${html}</p>`;

/** Saffron pill button, as on the site */
export const button = (label, href) =>
  href
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;"><tr>
  <td style="border-radius:999px;background:${C.primary};">
    <a href="${escapeHtml(href)}" target="_blank" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:15px;font-weight:700;color:${C.navy};text-decoration:none;border-radius:999px;">${escapeHtml(label)} &rarr;</a>
  </td></tr></table>`
    : "";

/** Label / value rows (values are given as safe HTML) */
export const detailsTable = (rows) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;border:1px solid ${C.line};border-radius:10px;border-collapse:separate;">
${rows
  .filter(([, value]) => value)
  .map(
    ([label, value], i) => `<tr>
  <td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${C.muted};width:110px;vertical-align:top;">${escapeHtml(label)}</td>
  <td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:15px;line-height:1.6;color:${C.navy};vertical-align:top;">${value}</td>
</tr>`,
  )
  .join("\n")}
</table>`;

/** Numbered steps, for "what happens next" */
export const steps = (items) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;">
${items
  .map(
    (item, i) => `<tr>
  <td style="width:34px;padding:0 0 12px;vertical-align:top;">
    <div style="width:26px;height:26px;border-radius:999px;background:${C.primaryLight};color:${C.navy};font-family:${FONT};font-size:13px;font-weight:700;line-height:26px;text-align:center;">${i + 1}</div>
  </td>
  <td style="padding:3px 0 12px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.muted};">${item}</td>
</tr>`,
  )
  .join("\n")}
</table>`;

/**
 * A full email. `heading` can hold one highlighted part: [lead, accent].
 * `preheader` is the preview line shown in the inbox list.
 */
export const emailLayout = ({ preheader = "", eyebrow = "", heading, body, footer = "" }) => {
  const [lead, accent] = Array.isArray(heading) ? heading : [heading];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<title>${escapeHtml(lead)}${accent ? ` ${escapeHtml(accent)}` : ""}</title>
<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;700&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
    <tr><td style="padding:0 4px 20px;">
      <a href="${SITE_URL}" target="_blank" style="text-decoration:none;">
        <img src="${LOGO_URL}" width="36" height="36" alt="" style="vertical-align:middle;border:0;border-radius:8px;" />
        <span style="vertical-align:middle;margin-left:8px;font-family:${FONT};font-size:18px;font-weight:700;color:${C.navy};">System Heuristics</span>
      </a>
    </td></tr>
    <tr><td style="background:${C.card};border:1px solid ${C.line};border-radius:10px;padding:36px 32px;">
      ${eyebrow ? `<p style="margin:0 0 14px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${C.navy};"><span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:${C.primary};margin-right:8px;vertical-align:middle;"></span>${escapeHtml(eyebrow)}</p>` : ""}
      <h1 style="margin:0 0 20px;font-family:${FONT};font-size:28px;line-height:1.25;font-weight:700;color:${C.navy};">${escapeHtml(lead)}${accent ? `<br /><span style="color:${C.primary};">${escapeHtml(accent)}</span>` : ""}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:20px 8px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};text-align:center;">
      ${footer}
      <p style="margin:8px 0 0;"><a href="${SITE_URL}" target="_blank" style="color:${C.navy};text-decoration:underline;">systemheuristics.com</a> &middot; Your external tech team</p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
};

export const signOff = () =>
  paragraph(`Thanks,<br /><strong style="color:${C.navy};">The System Heuristics team</strong>`);

export const mailtoLink = (email) =>
  `<a href="mailto:${escapeHtml(email)}" style="color:${C.navy};">${escapeHtml(email)}</a>`;
