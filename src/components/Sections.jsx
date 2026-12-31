import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FAQS,
  PEOPLE,
  PROCESS_STEPS,
  SECTORS,
  TECHNOLOGY_PILLARS,
} from "../data/siteData";
import { MotionPlayer } from "./MotionPlayer";
import { Reveal } from "./Reveal";

export function ServiceCard({ service }) {
  return (
    <article className="card illustrated">
      <Link
        className="imageLink"
        aria-label={`Explore ${service.title}`}
        to={`/services/${service.slug}`}
      >
        <img
          className="shot"
          width={720}
          height={480}
          loading="lazy"
          src={service.photo}
          alt={service.photoAlt}
        />
      </Link>
      <small className="tag">{String(service.id + 1).padStart(2, "0")}</small>
      <h3>
        <Link to={`/services/${service.slug}`}>
          {service.title} <span aria-hidden="true">↗</span>
        </Link>
      </h3>
      <p>{service.shortDescription}</p>
      <Link className="text" to={`/services/${service.slug}`}>
        {service.scope.title} <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function IndustryExplorer({ showIntroHeading = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sector = SECTORS[activeIndex];

  return (
    <div className="markets tint" id="industries">
      <section className="v8-section">
        {showIntroHeading && (
          <>
            <small className="tag">Industry explorer</small>
            <h2>
              Start with <em>your industry.</em>
            </h2>
            <p>
              Choose a sector to see how a team can handle a routine request and
              what happens when something changes.
            </p>
          </>
        )}

        <div className="options" role="group" aria-label="Choose a sector">
          {SECTORS.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              className={idx === activeIndex ? "active" : ""}
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div id="sector" className="split">
          <MotionPlayer
            src={sector.film}
            poster={sector.poster}
            label={`${sector.title} workflow example`}
          />
          <Reveal key={sector.slug} id="sectorText">
            <small>Example project · {sector.title}</small>
            <h3>{sector.exampleTitle}</h3>
            <p>{sector.summary}</p>
            <p>{sector.fieldNote}</p>
            <div className="actions">
              <Link className="btn" to={`/contact?industry=${sector.id}`}>
                Discuss this idea <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function LabsSection() {
  return (
    <section className="v8-section split demo" id="labs-preview">
      <div>
        <small>Rubium Labs · Interactive</small>
        <h2>Take a test drive.</h2>
        <p>
          Route a support request, test a booking flow or see how cloud capacity
          changes with demand. All three demos use sample data.
        </p>
        <Link className="btn white" to="/labs#agent">
          Enter Labs <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <aside>
        <Link to="/labs#agent">
          <span>Route a support ticket</span>
          <span aria-hidden="true">↗</span>
        </Link>
        <Link to="/labs#app">
          <span>Reserve a time slot</span>
          <span aria-hidden="true">↗</span>
        </Link>
        <Link to="/labs#cloud">
          <span>Simulate peak traffic</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </aside>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="v8-section split">
      <div>
        <small className="tag">How we work</small>
        <h2>
          From idea <em>to launch.</em>
        </h2>
        <p>
          Bring one example of the task you want to improve. A sample ticket,
          spreadsheet or screen recording gives the team a starting point for
          deciding what to build first.
        </p>
        <p>
          Before launch, agree on a way to measure the change, such as the time
          from a request arriving to someone taking ownership.
        </p>
      </div>
      <div>
        {PROCESS_STEPS.map((step, index) => (
          <details key={step.number} open={index === 0}>
            <summary>
              <span>
                {step.number} · {step.title}
              </span>
            </summary>
            <p>{step.description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function TeamDirectory({ fullTeam = false }) {
  const leaders = PEOPLE.slice(0, 3);
  const staff = PEOPLE.slice(3);

  return (
    <div className="leaders tint" id="people">
      <section className="v8-section">
        <div className="peopleTitle">
          <div>
            <small className="tag">Our people</small>
            <h2>
              Meet <em>Rubium AI.</em>
            </h2>
          </div>
          {!fullTeam && (
            <Link className="btn" to="/company#people">
              Meet the full team <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>

        <div className="portraits">
          {leaders.map((person) => (
            <a
              key={person.name}
              className="portrait"
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name}, ${person.role} on LinkedIn`}
            >
              <img
                src={person.image}
                alt={person.name}
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
              />
              <div className="identity">
                <div>
                  <h3>{person.name}</h3>
                  <span>{person.role}</span>
                </div>
                <b aria-hidden="true">↗</b>
              </div>
            </a>
          ))}
        </div>

        {fullTeam && (
          <div className="directory">
            {staff.map((person, index) => (
              <a
                key={person.name}
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <small>0{index + 4}</small>
                <h3>{person.name}</h3>
                <span>{person.role}</span>
                <b aria-hidden="true">↗</b>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(1);

  return (
    <div id="faq">
      <section aria-labelledby="faqTitle">
        <h2 id="faqTitle">
          Frequently
          <br />
          <em>Asked Questions</em>
        </h2>
        <div className="qaList">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article key={item.question} className="qa">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`answer-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="answer"
                  id={`answer-${idx}`}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="faqAction">
          Still have questions?{" "}
          <Link to="/contact">Book a call ↗</Link>
        </div>
      </section>
    </div>
  );
}

export function TechnologySection() {
  return (
    <section id="technology" className="v8-section">
      <small className="tag">Technology</small>
      <h2>
        Behind each <em>product.</em>
      </h2>
      <div className="grid">
        {TECHNOLOGY_PILLARS.map((pillar) => (
          <article key={pillar.title} className="panel">
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
