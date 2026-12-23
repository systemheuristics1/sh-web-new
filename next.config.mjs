// Next.js settings for the System Heuristics website.

// The booking page link is set in one place only: BOOKING_CALENDAR_LINK in
// the environment (.env.local, or the Vercel project settings)
const BOOKING_URL = process.env.BOOKING_CALENDAR_LINK;

if (!BOOKING_URL) {
  console.warn(
    "BOOKING_CALENDAR_LINK is not set: booking buttons and /book will not work.",
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the dev server be opened through the ngrok tunnel
  allowedDevOrigins: ["scooter-nugget-ascend.ngrok-free.dev"],

  // Built into the site so browser code can read it as
  // process.env.BOOKING_CALENDAR_LINK (it's a public link)
  env: {
    BOOKING_CALENDAR_LINK: BOOKING_URL || "",
  },

  async redirects() {
    return [
      // /book goes straight to the booking page (temporary, so the link can change)
      ...(BOOKING_URL
        ? [{ source: "/book", destination: BOOKING_URL, permanent: false }]
        : []),
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
