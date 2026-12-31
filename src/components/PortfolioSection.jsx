import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { WORKS } from "../data/siteData";
import { MotionPlayer } from "./MotionPlayer";

export function PortfolioSection({ all = false }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);
  const dismissBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const selectedProject =
    selectedIndex !== null ? WORKS[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
      window.setTimeout(() => {
        dismissBtnRef.current?.focus();
      }, 0);
    } else if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
      if (
        lastTriggerRef.current &&
        typeof lastTriggerRef.current.focus === "function"
      ) {
        lastTriggerRef.current.focus();
      }
    }
  }, [selectedIndex]);

  const closeDialog = () => {
    setSelectedIndex(null);
  };

  return (
    <section id="portfolio" className="portfolio">
      <div className="folioHead">
        <div>
          <small className="tag">Example projects</small>
          {all ? (
            <h1>
              Our <em>work.</em>
            </h1>
          ) : (
            <h2>
              Explore the <em>portfolio.</em>
            </h2>
          )}
        </div>

        {all ? (
          <p>
            Explore four ways to improve everyday work. Select a project to see
            the workflow and try a sample.
          </p>
        ) : (
          <Link className="text" to="/work">
            Our work <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>

      <div className="folioGrid">
        {WORKS.map((item, idx) => (
          <button
            key={item.slug}
            type="button"
            className="projectTile"
            aria-haspopup="dialog"
            aria-label={`Explore ${item.title}`}
            onClick={(event) => {
              lastTriggerRef.current = event.currentTarget;
              setSelectedIndex(idx);
            }}
          >
            <span className="thumb">
              <img
                loading="lazy"
                width={480}
                height={288}
                src={item.image}
                alt={item.title}
              />
            </span>
            <span className="projectName">
              <span>{item.shortTitle}</span>
              <b aria-hidden="true">↗</b>
            </span>
            <span className="projectIntro">{item.summary}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        id="projectPanel"
        aria-labelledby="projectTitle"
        onCancel={(event) => {
          if (document.querySelector("#projectPanel .motion.expanded")) {
            event.preventDefault();
            return;
          }
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          const dialog = dialogRef.current;
          if (!dialog || event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            closeDialog();
          }
        }}
      >
        <div className="between">
          <small id="projectIndex">
            {selectedProject
              ? `Project 0${selectedProject.id + 1} / 0${WORKS.length}`
              : ""}
          </small>
          <button
            ref={dismissBtnRef}
            type="button"
            id="dismissProject"
            aria-label="Close project"
            onClick={closeDialog}
          >
            ×
          </button>
        </div>

        <div className="projectBody">
          {selectedProject && (
            <>
              <MotionPlayer
                key={selectedProject.slug}
                src={selectedProject.film}
                poster={selectedProject.poster}
                label={selectedProject.title}
                forceActive
              />
              <div id="projectCopy">
                <h3 id="projectTitle">{selectedProject.title}</h3>
                <p>
                  {selectedProject.summary} {selectedProject.projectNote}
                </p>
                <Link
                  className="btn"
                  to={selectedProject.link}
                  onClick={closeDialog}
                >
                  {selectedProject.linkLabel} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
