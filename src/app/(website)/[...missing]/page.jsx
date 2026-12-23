import { notFound } from "next/navigation";

// Any URL no other route matches: show the website's 404 page (with nav and
// footer) and answer with a 404 status
export default function MissingPage() {
  notFound();
}
