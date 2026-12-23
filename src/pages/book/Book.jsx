import { useEffect } from "react";
import { BOOKING_URL } from "../../data/pages/home/HomeLandingData";

// /book goes straight to the booking page (BOOKING_URL) and shows nothing.
// Opening /book directly is redirected before the app loads (vercel.json,
// server.js, and a small script in index.html); this covers moving to /book
// from inside the site.
const Book = () => {
  useEffect(() => {
    window.location.replace(BOOKING_URL);
  }, []);

  return null;
};

export default Book;
