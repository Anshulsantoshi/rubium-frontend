import { Link } from "react-router-dom";
import { PEXELS_CLIP_IDS } from "../data/siteData";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { SiteLayout } from "../components/SiteLayout";

export default function CreditsPage() {
  useDocumentMeta({
    title: "Media Credits · Production Notes | Rubium AI",
    description:
      "Media attribution for stock video clips, AI-generated illustrative photographs, official Rubium AI brand assets, and verified team directory links.",
    path: "/credits",
  });

  return (
    <SiteLayout>
      <div className="sky">
        <section className="v8-section intro">
          <small className="tag">Production notes</small>
          <h1>
            Media <em>credits.</em>
          </h1>
          <p>
            This preview uses illustrative stock footage of software
            development and meetings. The people in these clips are models, not
            Rubium AI employees. Service photographs (<code>photos/0.webp</code>
            –<code>11.webp</code>) are AI-generated illustrations. Project
            imagery is conceptual. The directory links to real team profiles.
          </p>
        </section>
      </div>

      <section className="v8-section thin">
        <small className="tag">Stock video clips</small>
        <h2>
          Pexels <em>attribution.</em>
        </h2>
        <div style={{ marginBottom: "32px" }}>
          {PEXELS_CLIP_IDS.map((id) => (
            <a
              key={id}
              className="linkrow between"
              href={`https://www.pexels.com/video/${id}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>Pexels clip {id} ↗</strong>
              <span>Pexels</span>
            </a>
          ))}
        </div>

        <article className="panel">
          <small className="tag">Brand &amp; fonts</small>
          <h3>Original Rubium AI assets</h3>
          <p>
            Original ruby logo and verified team profiles from Rubium AI. Video
            edits combine stock clips with illustrative workflow captions.
            Typography uses self-hosted Inter (
            <a href="/fonts/OFL.txt" target="_blank" rel="noopener noreferrer">
              OFL.txt
            </a>
            ) and Playfair Display (
            <a
              href="/fonts/Playfair-OFL.txt"
              target="_blank"
              rel="noopener noreferrer"
            >
              Playfair-OFL.txt
            </a>
            ).
          </p>
          <div className="actions">
            <Link className="btn" to="/">
              Back to home <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>
    </SiteLayout>
  );
}
