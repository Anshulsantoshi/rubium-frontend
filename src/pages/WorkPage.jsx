import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { PortfolioSection } from "../components/PortfolioSection";
import { LabsSection, ProcessSection } from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

export default function WorkPage() {
  useDocumentMeta({
    title: "Our Work · Example Projects | Rubium AI",
    description:
      "Explore four illustrative Rubium AI portfolio projects across business automation, enterprise platforms, digital commerce, and analytics.",
    path: "/work",
  });

  return (
    <SiteLayout>
      <PortfolioSection all />
      <LabsSection />
      <ProcessSection />
    </SiteLayout>
  );
}
