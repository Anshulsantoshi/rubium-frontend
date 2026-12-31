import { Link } from "react-router-dom";
import { CONTACT_EMAIL, WHATSAPP_URL } from "../data/siteData";

export function Footer() {
  return (
    <div className="end">
      <footer className="v8-footer">
        <div className="between">
          <div>
            <small>Rubium AI</small>
            <h2>What’s next for you?</h2>
          </div>
          <Link className="btn white" to="/contact">
            Start a project <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="between">
          <nav aria-label="Footer navigation">
            <Link to="/services">Services</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/work">Our work</Link>
            <Link to="/labs">Labs</Link>
            <Link to="/company">Company</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="flex" style={{ flexWrap: "wrap", gap: "18px" }}>
            <a
              href="https://www.instagram.com/rubium_ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>
            <a
              href="https://www.linkedin.com/company/rubium-ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>

        <p>
          © 2026 Rubium AI · Concept preview ·{" "}
          <Link to="/credits">Media credits</Link>
        </p>
      </footer>
    </div>
  );
}
