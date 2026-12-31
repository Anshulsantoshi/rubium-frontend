import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CONTACT_EMAIL,
  SECTORS,
  SERVICES,
  WHATSAPP_URL,
} from "../data/siteData";
import { submitContactEnquiry } from "../services/api";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveInitialService(searchParams) {
  const svcParam = searchParams.get("service");
  const idParam = searchParams.get("id");

  if (svcParam) {
    const lower = svcParam.toLowerCase();
    const match = SERVICES.find(
      (s) => s.slug === lower || s.title.toLowerCase() === lower
    );
    if (match) return match.title;
  }

  if (idParam !== null && idParam !== "") {
    const idx = Number(idParam);
    if (Number.isInteger(idx) && SERVICES[idx]) {
      return SERVICES[idx].title;
    }
  }

  return "";
}

function resolveInitialIndustry(searchParams) {
  const indParam = searchParams.get("industry");
  if (!indParam) return "";

  const asNum = Number(indParam);
  if (Number.isInteger(asNum) && SECTORS[asNum]) {
    return SECTORS[asNum].title;
  }

  const lower = indParam.toLowerCase();
  const match = SECTORS.find(
    (item) => item.slug === lower || item.title.toLowerCase() === lower
  );
  return match ? match.title : "";
}

export function ContactSection({ showTimeline = true, headingAs = "h2" }) {
  const [searchParams] = useSearchParams();
  const initialService = useMemo(
    () => resolveInitialService(searchParams),
    [searchParams]
  );
  const initialIndustry = useMemo(
    () => resolveInitialIndustry(searchParams),
    [searchParams]
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    industry: initialIndustry,
    projectOverview: "",
    consent: false,
    website: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: initialService || prev.service,
      industry: initialIndustry || prev.industry,
    }));
  }, [initialService, initialIndustry]);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }

    const sanitizedPhone = formData.phone.replace(/\D/g, "").slice(-10);
    if (sanitizedPhone.length !== 10 || !/^[0-9]{10}$/.test(sanitizedPhone)) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (formData.projectOverview.trim().length < 10) {
      nextErrors.projectOverview =
        "Please describe your project goals (at least 10 characters).";
    }

    if (!formData.consent) {
      nextErrors.consent =
        "Please confirm consent so our team can respond to your enquiry.";
    }

    return { nextErrors, sanitizedPhone };
  };

  const buildMailtoHref = () => {
    const lines = [
      `Name: ${formData.fullName.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Company: ${formData.company.trim() || "N/A"}`,
      `Service: ${formData.service || "General enquiry"}`,
      `Industry: ${formData.industry || "Not specified"}`,
      "",
      formData.projectOverview.trim(),
    ].join("\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Project enquiry — ${formData.service || "Rubium AI"}`
    )}&body=${encodeURIComponent(lines)}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (formData.website.trim() !== "") {
      setSubmitState({
        type: "success",
        message: "Thank you. Your enquiry has been recorded.",
      });
      return;
    }

    const { nextErrors, sanitizedPhone } = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitState({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    setSubmitState(null);
    setSubmitting(true);

    const overviewWithIndustry = formData.industry
      ? `[Industry: ${formData.industry}]\n${formData.projectOverview.trim()}`
      : formData.projectOverview.trim();

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: sanitizedPhone,
      company: formData.company.trim() || "N/A",
      service: formData.service || "N/A",
      industry: formData.industry || "General",
      consent: formData.consent,
      projectOverview: overviewWithIndustry,
    };

    try {
      await submitContactEnquiry(payload);
      setSubmitState({
        type: "success",
        message:
          "Thank you! Your discovery call request has been received. Our team will respond within 4 business hours.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        service: initialService,
        industry: initialIndustry,
        projectOverview: "",
        consent: false,
        website: "",
      });
    } catch (error) {
      setSubmitState({
        type: "error",
        message:
          error?.response?.data?.message ||
          "We could not submit your booking request right now. You can retry, email us directly, or message us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const HeadingTag = headingAs;

  return (
    <section id="contact" className="v8-section split" style={{ alignItems: "start" }}>
      <div>
        <small className="tag">Contact us</small>
        <HeadingTag>
          Plan a <em>discovery call.</em>
        </HeadingTag>
        <p>
          Share your workflow, timeline, and goals. Our engineers in Gurugram
          respond within 4 business hours.
        </p>

        <div className="actions">
          <a
            className="btn"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a className="text" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p>Gurugram, Haryana, India</p>

        {showTimeline && (
          <article className="panel" style={{ marginTop: "28px" }}>
            <small className="tag">Engagement timeline</small>
            <ul className="v8-timeline-list">
              <li>
                <span>1</span>
                <div>Day 1: Discovery Call</div>
              </li>
              <li>
                <span>2</span>
                <div>Day 3: Technical Proposal</div>
              </li>
              <li>
                <span>3</span>
                <div>Day 7: Contract &amp; Kickoff</div>
              </li>
              <li>
                <span>4</span>
                <div>Week 2: Sprint 1 Begins</div>
              </li>
            </ul>
          </article>
        )}
      </div>

      <form
        id="contact-form"
        className="panel"
        noValidate
        onSubmit={handleSubmit}
      >
        <h3>Book a call</h3>
        <p>
          Fields marked with <span aria-hidden="true">*</span> are required.
        </p>

        <div className="v8-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">
            Website
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="v8-form-row">
          <div className="v8-field">
            <label htmlFor="fullName">
              Full name <span className="req">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Jane Smith"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "err-fullName" : undefined}
              required
            />
            {errors.fullName && (
              <p id="err-fullName" className="v8-field-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="v8-field">
            <label htmlFor="email">
              Work email <span className="req">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane@enterprise.com"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              required
            />
            {errors.email && (
              <p id="err-email" className="v8-field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="v8-form-row">
          <div className="v8-field">
            <label htmlFor="phone">
              Phone number <span className="req">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "err-phone" : undefined}
              required
            />
            {errors.phone && (
              <p id="err-phone" className="v8-field-error" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="v8-field">
            <label htmlFor="company">Company / Organization</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Acme Corp"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="v8-form-row">
          <div className="v8-field">
            <label htmlFor="service">Service of interest</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">Select a service...</option>
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <div className="v8-field">
            <label htmlFor="industry">Industry</label>
            <select
              id="industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
            >
              <option value="">Other / General</option>
              {SECTORS.map((sector) => (
                <option key={sector.slug} value={sector.title}>
                  {sector.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="v8-field">
          <label htmlFor="projectOverview">
            Project overview <span className="req">*</span>
          </label>
          <textarea
            id="projectOverview"
            name="projectOverview"
            placeholder="Tell us about your workflow, goals, and timeline..."
            value={formData.projectOverview}
            onChange={handleChange}
            aria-invalid={Boolean(errors.projectOverview)}
            aria-describedby={
              errors.projectOverview ? "err-projectOverview" : undefined
            }
            required
          />
          {errors.projectOverview && (
            <p
              id="err-projectOverview"
              className="v8-field-error"
              role="alert"
            >
              {errors.projectOverview}
            </p>
          )}
        </div>

        <label className="v8-consent" htmlFor="consent">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={formData.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "err-consent" : undefined}
          />
          <span>
            I consent to Rubium AI storing and using these details to respond
            and coordinate a discovery call.
          </span>
        </label>
        {errors.consent && (
          <p id="err-consent" className="v8-field-error" role="alert">
            {errors.consent}
          </p>
        )}

        <div className="actions">
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Sending request…" : "Send message & book call →"}
          </button>
        </div>

        {submitState && (
          <div
            className={`v8-status-banner ${submitState.type}`}
            role={submitState.type === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            <p style={{ margin: 0, color: "inherit" }}>{submitState.message}</p>
            {submitState.type === "error" && (
              <p style={{ marginTop: "8px", color: "inherit" }}>
                <a
                  href={buildMailtoHref()}
                  style={{ textDecoration: "underline", fontWeight: 700 }}
                >
                  Draft enquiry in your email app ↗
                </a>{" "}
                or{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline", fontWeight: 700 }}
                >
                  message on WhatsApp ↗
                </a>
                .
              </p>
            )}
          </div>
        )}
      </form>
    </section>
  );
}
