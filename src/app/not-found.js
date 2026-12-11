import DotField from "@/components/ui/dot-field/DotField";
import Navbar from "@/utils/navbar/Navbar";
import Footer from "@/utils/footer/Footer";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on System Heuristics. Return home or explore our projects and contact options.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <DotField />
      <Navbar />
      <main id="main-content" />
      <Footer />
    </>
  );
}
