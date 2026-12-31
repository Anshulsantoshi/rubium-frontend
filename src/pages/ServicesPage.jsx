import { SERVICES } from "../data/siteData";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Reveal } from "../components/Reveal";
import {
  LabsSection,
  ServiceCard,
  TechnologySection,
} from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

export default function ServicesPage() {
  useDocumentMeta({
    title: "Services · 11 Capabilities | Rubium AI",
    description:
      "Explore all 11 Rubium AI capabilities with illustrative workflow photographs, scope notes, and technical deliverables.",
    path: "/services",
  });

  return (
    <SiteLayout>
      <div className="sky">
        <section className="v8-section intro">
          <small className="tag">Our capabilities</small>
          <h1>
            What we <em>build.</em>
          </h1>
          <p>
            Choose a starting point for your project. Each service can stand
            alone or form part of a larger build.
          </p>
        </section>
      </div>

      <section className="v8-section thin">
        <Reveal className="grid">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </Reveal>
      </section>

      <LabsSection />
      <TechnologySection />
    </SiteLayout>
  );
}
