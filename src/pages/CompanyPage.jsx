import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { MotionPlayer } from "../components/MotionPlayer";
import {
  ProcessSection,
  TeamDirectory,
  TechnologySection,
} from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

export default function CompanyPage() {
  useDocumentMeta({
    title: "Company · Inside Rubium AI",
    description:
      "Rubium AI is an AI engineering and software development company based in Gurugram. Meet the team and see how we collaborate.",
    path: "/company",
  });

  return (
    <SiteLayout>
      <div className="sky">
        <section className="v8-section intro">
          <small className="tag">Company</small>
          <h1>
            Inside <em>Rubium AI.</em>
          </h1>
          <p>
            Rubium AI is an AI engineering and software development company
            based in Gurugram. Our designers and engineers work with teams from
            early prototypes to operating production systems.
          </p>
        </section>
      </div>

      <section className="v8-section split">
        <div>
          <small className="tag">Working together</small>
          <h2>
            Inside a <em>project.</em>
          </h2>
          <p>
            A support lead can explain which cases need judgement. A designer
            turns those decisions into a review screen. An engineer connects the
            screen to the tools the team already uses.
          </p>
          <p>
            Walk through a difficult case together before launch. Who can change
            a decision? What gets recorded? How does the next person pick up the
            request?
          </p>
          <p style={{ fontSize: "14px", opacity: 0.85 }}>
            Illustrative studio footage uses stock models (not Rubium AI
            employees). <Link className="text" to="/credits">Media credits ↗</Link>
          </p>
        </div>

        <MotionPlayer
          src="/media/Rubium-Film.mp4"
          poster="/films/hero.jpg"
          label="Illustrative stock footage of team collaboration"
        />
      </section>

      <TeamDirectory fullTeam />
      <ProcessSection />
      <TechnologySection />
    </SiteLayout>
  );
}
