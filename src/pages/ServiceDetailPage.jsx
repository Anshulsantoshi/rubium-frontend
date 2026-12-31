import { Link, useParams } from "react-router-dom";
import { SERVICES } from "../data/siteData";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { MotionPlayer } from "../components/MotionPlayer";
import { ProcessSection, ServiceCard } from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";
import NotFoundPage from "./NotFoundPage";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const serviceIndex = SERVICES.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? SERVICES[serviceIndex] : null;

  useDocumentMeta({
    title: service
      ? `${service.title} · Rubium AI`
      : "Service not found · Rubium AI",
    description: service
      ? `${service.shortDescription} ${service.scope.story}`
      : "Requested Rubium AI service page.",
    path: service ? `/services/${service.slug}` : "/services",
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const related = [1, 2, 3].map(
    (offset) => SERVICES[(serviceIndex + offset) % SERVICES.length]
  );

  return (
    <SiteLayout>
      {/* Full-bleed edge-to-edge background video (~76svh) with cropped lower-third caption */}
      <div className="feature">
        <MotionPlayer
          src={service.film}
          poster={service.poster}
          label={service.title}
          featureCrop
        />
        <section className="v8-section">
          <Link to="/services">← All services</Link>
          <h1>{service.title}</h1>
          <p>{service.shortDescription}</p>
          <div className="actions">
            <Link
              className="btn white"
              to={`/contact?service=${encodeURIComponent(service.slug)}`}
            >
              Discuss this service <span aria-hidden="true">↗</span>
            </Link>
            <a href="#workflow">See the workflow ↓</a>
          </div>
        </section>
      </div>

      {/* Matching example photo + example workflow & deliverables */}
      <section id="workflow" className="v8-section split story">
        <div>
          <img
            className="shot"
            width={720}
            height={480}
            loading="lazy"
            src={service.photo}
            alt={service.photoAlt}
          />
        </div>
        <div>
          <small className="tag">Example workflow</small>
          <h2>{service.scope.title}</h2>
          <p>{service.scope.story}</p>
          <h3>What you could receive</h3>
          <p>{service.scope.output}</p>
          {service.lab && (
            <div className="actions">
              <Link className="btn" to={`/labs#${service.lab.hash}`}>
                {service.lab.label} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Unique three-step pilot notes */}
      <div className="tint">
        <section className="v8-section pilot">
          <small className="tag">Planning a pilot (example)</small>
          <h2>{service.pilot.question}</h2>
          <div className="grid">
            {service.pilot.steps.map((body, idx) => (
              <article key={idx}>
                <small>0{idx + 1}</small>
                <h3>
                  {
                    [
                      "Set the scope",
                      "Test a difficult case",
                      "Measure the result",
                    ][idx]
                  }
                </h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <ProcessSection />

      <div className="tint">
        <section className="v8-section thin">
          <small className="tag">Related services</small>
          <div className="grid">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
