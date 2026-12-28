import React, { useState } from "react";
import { Flag, Heading } from "./Transitions";
import { projects } from "./profile";
function Payroll() {
  const [admin, set] = useState(true);
  return (
    <>
      <div className="toolbar">
        Employee records
        <button onClick={() => set(!admin)}>
          Switch to {admin ? "viewer" : "admin"}
        </button>
      </div>
      <p>Access level / {admin ? "Administrator" : "Viewer"}</p>
      {["Engineering", "Operations", "Design"].map((name, i) => (
        <div className="line" key={name}>
          <span>{name}</span>
          <span>
            {admin ? ["৳ 52,000", "৳ 48,500", "৳ 45,000"][i] : "Restricted"}
          </span>
        </div>
      ))}
    </>
  );
}
function News() {
  const [step, set] = useState(0);
  return (
    <>
      <div className="toolbar">
        Text processing
        <button onClick={() => set((step + 1) % 3)}>
          {["Clean text", "Extract features", "Reset"][step]}
        </button>
      </div>
      <p>{["Sample headline", "Normalized tokens", "Word counts"][step]}</p>
      {step === 0 ? (
        <h3>City opens new library, expands city services.</h3>
      ) : step === 1 ? (
        <div className="tokens">
          {"city opens new library expands city services"
            .split(" ")
            .map((t, i) => (
              <span key={i}>{t}</span>
            ))}
        </div>
      ) : (
        ["city", "library", "services"].map((t, i) => (
          <div className="line" key={i}>
            {t}
            <meter min="0" max="2" value={i ? 1 : 2} />
            {i ? 1 : 2}
          </div>
        ))
      )}
    </>
  );
}
function Shop() {
  const [qty, set] = useState(1);
  return (
    <>
      <div className="toolbar">
        Order summary<span>BDT</span>
      </div>
      <div className="line">
        Notebook <span>৳ 250</span>
      </div>
      <div className="line">
        Quantity
        <div>
          <button
            aria-label="Remove one"
            disabled={qty === 1}
            onClick={() => set(qty - 1)}
          >
            −
          </button>{" "}
          &nbsp;{qty}&nbsp;{" "}
          <button aria-label="Add one" onClick={() => set(qty + 1)}>
            +
          </button>
        </div>
      </div>
      <div className="line">
        Subtotal<strong>৳ {qty * 250}</strong>
      </div>
    </>
  );
}
export default function Projects({ index, select, discuss }) {
  const project = projects[index],
    Example = [Payroll, News, Shop][index];
  return (
    <section id="projects" className="pad">
      <Flag dark />
      <div className="eyebrow">Development / Machine learning</div>
      <Heading>Selected work</Heading>
      <div className="tabs">
        {projects.map((p, i) => (
          <button
            key={p.short}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {p.short}
          </button>
        ))}
      </div>
      <div className="project-stage">
        <div className="two case" key={index}>
          <div className="product">
            <div className="caption">
              <i />
              Interactive example · Sample data
            </div>
            <Example />
          </div>
          <div aria-live="polite">
            <h3>{project.title}</h3>
            <p>{project.body}</p>
            <div className="tech">{project.stack}</div>
            <a
              href="#contact"
              className="btn"
              onClick={() => discuss(project.title)}
            >
              Discuss project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
