import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { ContactSection } from "../components/ContactSection";
import { FaqSection } from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

export default function ContactPage() {
  useDocumentMeta({
    title: "Contact · Plan a Discovery Call | Rubium AI",
    description:
      "Book a discovery call with Rubium AI in Gurugram, India. Retain service and industry context or reach us via WhatsApp and email.",
    path: "/contact",
  });

  return (
    <SiteLayout>
      <ContactSection showTimeline headingAs="h1" />
      <FaqSection />
    </SiteLayout>
  );
}
