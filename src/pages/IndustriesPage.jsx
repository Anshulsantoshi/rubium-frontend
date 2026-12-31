import { useDocumentMeta } from "../hooks/useDocumentMeta";
import {
  FaqSection,
  IndustryExplorer,
  ProcessSection,
} from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

export default function IndustriesPage() {
  useDocumentMeta({
    title: "Industries · Nine Starting Points | Rubium AI",
    description:
      "Explore nine industry starting points with contextual workflow clips, exception scenarios, and direct discovery call context.",
    path: "/industries",
  });

  return (
    <SiteLayout>
      <div className="sky">
        <section className="v8-section intro">
          <small className="tag">Industries</small>
          <h1>
            Nine industries.
            <br />
            <em>Nine starting points.</em>
          </h1>
          <p>
            Explore sample projects and bring your own workflow to a discovery
            call.
          </p>
        </section>
      </div>

      <IndustryExplorer showIntroHeading={false} />
      <ProcessSection />
      <FaqSection />
    </SiteLayout>
  );
}
