import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ProcessSection } from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

const LAB_ITEMS = [
  {
    id: "agent",
    title: "Support routing",
    description: "Choose a ticket and inspect the proposed reply.",
  },
  {
    id: "app",
    title: "Appointment booking",
    description: "Pick a time and preview the confirmation.",
  },
  {
    id: "cloud",
    title: "Cloud capacity",
    description: "Adjust demand to see how many servers are needed.",
  },
];

const TICKETS = [
  {
    label: "Where is order #4821?",
    team: "Shipping",
    source: "Order #4821 • In transit",
    msg: "Your order is on the way. The estimated arrival is Friday.",
  },
  {
    label: "I was charged twice.",
    team: "Billing",
    source: "Duplicate payment • Review required",
    msg: "I’ve flagged the payment for billing review. Our team will verify both charges before confirming any refund.",
  },
  {
    label: "Can I change my appointment?",
    team: "Scheduling",
    source: "Calendar • Two slots available",
    msg: "We can offer 10 AM or 3 PM tomorrow. Which time works better?",
  },
];

const SLOTS = ["10:00 AM", "12:30 PM", "3:00 PM"];

function resolveLab(hash) {
  const key = hash.replace(/^#/, "");
  return ["agent", "app", "cloud"].includes(key) ? key : "agent";
}

export default function LabsPage() {
  useDocumentMeta({
    title: "Rubium Labs · Try a Workflow | Rubium AI",
    description:
      "Experiment with three inline Rubium AI workflow demos using sample data: support routing, appointment booking, and cloud capacity.",
    path: "/labs",
  });

  const { hash } = useLocation();
  const reduced = useReducedMotion();
  const activeLab = resolveLab(hash);

  const [ticketIdx, setTicketIdx] = useState(0);
  const [agentRunning, setAgentRunning] = useState(false);
  const [agentOutput, setAgentOutput] = useState("");
  const runIdRef = useRef(0);

  const [selectedSlot, setSelectedSlot] = useState(-1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [rps, setRps] = useState(700);
  const labBoxRef = useRef(null);

  useEffect(() => {
    if (hash && window.innerWidth < 741) {
      labBoxRef.current?.scrollIntoView();
    }
  }, [hash]);

  const runSimulation = async () => {
    const id = ++runIdRef.current;
    const item = TICKETS[ticketIdx];
    setAgentRunning(true);
    setAgentOutput(`01  Routing to ${item.team}`);

    const lines = [
      `02  ${item.source}`,
      `03  Draft for review\n“${item.msg}”`,
    ];

    for (const line of lines) {
      await new Promise((resolve) => setTimeout(resolve, reduced ? 0 : 520));
      if (runIdRef.current !== id) return;
      setAgentOutput((prev) => `${prev}\n${line}`);
    }
    setAgentRunning(false);
  };

  const instances = Math.ceil(rps / 200);
  const utilisation = Math.round(rps / (instances * 2.5));
  const capacity = 250 * instances;

  return (
    <SiteLayout>
      <section className="v8-section split labpage">
        <div>
          <small className="tag">Rubium Labs</small>
          <h1>
            Try a <em>workflow.</em>
          </h1>
          <p>
            Experiment with sample data. No messages are sent, bookings made or
            servers provisioned.
          </p>

          <div className="lablinks">
            {LAB_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={`#${item.id}`}
                className={activeLab === item.id ? "active" : ""}
              >
                <strong>
                  {item.title} <span aria-hidden="true">↗</span>
                </strong>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div id="labbox" ref={labBoxRef}>
          {activeLab === "agent" && (
            <div id="agent">
              <h2>From inbox to draft.</h2>
              <small>Rule-based simulation · Sample data</small>
              <div className="sample">
                <label htmlFor="ticket">
                  Sample support ticket
                  <select
                    id="ticket"
                    value={ticketIdx}
                    disabled={agentRunning}
                    onChange={(event) => {
                      setTicketIdx(Number(event.target.value));
                      setAgentOutput("");
                    }}
                  >
                    {TICKETS.map((t, idx) => (
                      <option key={t.label} value={idx}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="btn"
                  id="run"
                  disabled={agentRunning}
                  onClick={runSimulation}
                >
                  {agentRunning ? "Running simulation…" : "Run simulation ▶"}
                </button>
                <output aria-live="polite" id="answer">
                  {agentOutput}
                </output>
              </div>
              <p>
                In production, the agent would consult approved records and hand
                the draft to a team member before sending.
              </p>
            </div>
          )}

          {activeLab === "app" && (
            <div id="app">
              <h2>Book a studio visit.</h2>
              <small>Interactive prototype · Sample slots</small>
              <div id="booking" className="sample">
                {bookingConfirmed ? (
                  <>
                    <small>Sample booking confirmed</small>
                    <h3>Friday · {SLOTS[selectedSlot]}</h3>
                    <p>No real appointment was made.</p>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        setBookingConfirmed(false);
                        setSelectedSlot(-1);
                      }}
                    >
                      Start over
                    </button>
                  </>
                ) : (
                  <>
                    <small>Friday · New Delhi (Sample)</small>
                    <h3>Choose a time</h3>
                    <div className="options">
                      {SLOTS.map((slot, idx) => (
                        <button
                          key={slot}
                          type="button"
                          className={selectedSlot === idx ? "chosen" : ""}
                          aria-pressed={selectedSlot === idx}
                          onClick={() => setSelectedSlot(idx)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {selectedSlot >= 0 && (
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setBookingConfirmed(true)}
                      >
                        Confirm sample visit →
                      </button>
                    )}
                  </>
                )}
              </div>
              <p>
                A shared booking service keeps customer and staff screens in
                sync. This example runs entirely on your device.
              </p>
            </div>
          )}

          {activeLab === "cloud" && (
            <div id="cloud">
              <h2>Scale a service.</h2>
              <small>Illustrative capacity model · Sample assumptions</small>
              <div className="sample">
                <label htmlFor="load">
                  Incoming requests per second
                  <input
                    type="range"
                    min={50}
                    max={2400}
                    step={50}
                    value={rps}
                    id="load"
                    onChange={(event) => setRps(Number(event.target.value))}
                  />
                </label>
                <output id="metrics" aria-live="polite">
                  <h3>{rps} requests / sec</h3>
                  <span className="bar">
                    <i style={{ width: `${Math.min(100, rps / 24)}%` }} />
                  </span>
                  {instances} active instances · {utilisation}% utilisation
                  <span className="bar">
                    <i style={{ width: `${Math.min(100, utilisation)}%` }} />
                  </span>
                  Total capacity {capacity} requests / sec
                </output>
              </div>
              <p>
                Each example instance handles 250 requests per second. The model
                adds instances to keep estimated utilisation at or below 80%.
                Actual capacity depends on load testing.
              </p>
            </div>
          )}
        </div>
      </section>

      <ProcessSection />
    </SiteLayout>
  );
}
