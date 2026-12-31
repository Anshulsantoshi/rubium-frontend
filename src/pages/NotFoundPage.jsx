import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { SiteLayout } from "../components/SiteLayout";

export default function NotFoundPage() {
  useDocumentMeta({
    title: "Page Not Found | Rubium AI",
    description: "The requested page could not be found on Rubium AI.",
    path: "/404",
  });

  return (
    <SiteLayout>
      <div className="sky">
        <section className="v3-section intro">
          <small className="tag">404</small>
          <h1>
            Page not <em>found.</em>
          </h1>
          <p>
            That route does not exist. Explore our services, interactive Labs,
            or contact the Rubium AI team directly.
          </p>
          <div className="actions">
            <Link className="btn" to="/">
              Back to home <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" to="/services">
              Explore all 11 services ↗
            </Link>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
