import RaceRibbon from "./RaceRibbon";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { contact, skills, milestones } from "./profile";
import { Portrait, Contours, useScroll, reduced } from "./Motion";
import Projects from "./Projects";
import "./styles.css";

const sections = ["Home", "Skills", "Experience", "Projects", "Contact"];
function Logo() {
  return (
    <svg className="logo" viewBox="0 0 103 40" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 38 10 2H26L30 20 45 2H61L51 38H38L44 17 26 38H22L18 17 12 38ZM66 2H93L85 29Q82 38 74 38H55L58 27H71L75 13H63Z"
      />
      <path fill="var(--a)" d="M90 28H101L98 38H87Z" />
    </svg>
  );
}
function Social() {
  return (
    <div className="social">
      <a href={contact.github} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.58.11.8-.25.8-.55v-2.16c-3.3.7-4-1.4-4-1.4-.55-1.35-1.35-1.72-1.35-1.72-1.08-.74.08-.73.08-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.82 2.8 1.29 3.5.98.11-.78.42-1.29.76-1.59-2.63-.3-5.4-1.32-5.4-5.88 0-1.3.46-2.37 1.22-3.2-.13-.31-.54-1.51.12-3.16 0 0 1-.33 3.28 1.22a11 11 0 0 1 5.96 0c2.28-1.55 3.28-1.22 3.28-1.22.66 1.65.25 2.85.12 3.16.76.83 1.22 1.9 1.22 3.2 0 4.57-2.78 5.57-5.43 5.87.43.37.81 1.09.81 2.2v3.19c0 .31.22.67.82.55A11.6 11.6 0 0 0 12 .7Z"
          />
        </svg>
        GitHub
      </a>
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#0966bb" />
          <path
            fill="white"
            d="M4 9h3.3v11H4zM9.5 9h3.2v1.5C14 8 20.5 7.3 20.5 14v6H17v-5.6c0-3.5-4-3.5-4 0V20H9.5z"
          />
          <circle fill="white" cx="5.6" cy="5.5" r="1.9" />
        </svg>
        LinkedIn
      </a>
      <a href={"mailto:" + contact.email}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        Email
      </a>
    </div>
  );
}
function Clock() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const visible = matchMedia("(min-width:961px)");
    const timer = setInterval(() => {
      if (visible.matches && !document.hidden && window.scrollY < innerHeight)
        set(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time>{now.toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka" })}</time>
  );
}
function Nav() {
  const ref = useRef();
  const links = sections.map((label, i) => (
    <a
      key={label}
      href={"#" + label.toLowerCase()}
      onClick={() => ref.current?.close()}
      style={{ "--i": i }}
    >
      {label}
    </a>
  ));
  return (
    <header>
      <a href="#home" aria-label="MD Jamil home">
        <Logo />
      </a>
      <nav>{links}</nav>
      <div className="actions">
        <a className="cv" target="_blank" rel="noopener" href="./resume.pdf">
          View résumé
        </a>
        <button className="menu" onClick={() => ref.current.showModal()}>
          Menu <span>☰</span>
        </button>
      </div>
      <dialog ref={ref}>
        <button onClick={() => ref.current.close()}>Close ×</button>
        {links}
        <Social />
      </dialog>
    </header>
  );
}
function Hero({ play }) {
  return (
    <section id="home">
      <Contours />
      <Nav />
      <div className="stripes" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Portrait />
      <div className="identity">
        <div className="eyebrow">
          <span className="flag" /> Dhaka, Bangladesh
        </div>
        <h1>
          MD <br />
          Jamil<b>.</b>
        </h1>
        <div className="role">Full Stack Web Developer</div>
        <p>
          I’m a <strong>BRAC University</strong> computer science graduate. At{" "}
          <strong>NerdLab</strong>, I built React apps and Node.js APIs. I also
          work with Python and machine learning.
        </p>
        <Social />
        <div className="hero-actions">
          <a className="btn" href="#projects">
            View projects
          </a>
          <button onClick={play}>
            <span className="play">▶</span> Play tour
          </button>
        </div>
      </div>
      <aside>
        <div className="bracket">
          <div className="caption">
            <i />
            Available for work
          </div>
          <h3>
            Let’s connect<b>.</b>
          </h3>
          <a href="#contact">Get in touch</a>
        </div>
        <div className="bracket pale">
          <div className="caption">Local time</div>
          <Clock />
          <div className="caption">Dhaka / UTC +6</div>
          <svg viewBox="-51 -51 102 102" aria-hidden="true">
            <circle r="49" />
            {[12, 25, 38].map((n) => (
              <ellipse key={n} rx={n} ry="49" />
            ))}
            <path d="M-49 0H49M0-49V49M-44 21H44M-44-21H44" />
          </svg>
        </div>
      </aside>
    </section>
  );
}
function Skills() {
  const [active, set] = useState(0);
  const nodes = [
    [70, 265],
    [162, 77],
    [367, 77],
    [466, 170],
    [379, 324],
    [245, 230],
  ];
  return (
    <section id="skills" className="pad dark">
      <RaceRibbon />
      <div className="eyebrow">Engineering toolkit</div>
      <h2 className="reveal">
        Technical skills<b>.</b>
      </h2>
      <div className="two">
        <div>
          {skills.map(([name, list], i) => (
            <div className="skill" key={name}>
              <button
                aria-expanded={active === i}
                onClick={() => set(active === i ? -1 : i)}
              >
                {name}
                <span>{active === i ? "−" : "+"}</span>
              </button>
              {active === i && <p>{list}</p>}
            </div>
          ))}
        </div>
        <svg
          className="map"
          viewBox="0 0 550 400"
          aria-label="Skill circuit"
          onPointerMove={(e) => {
            const v = e.currentTarget;
            const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
              v.getScreenCTM().inverse(),
            );
            v.style.setProperty("--tx", Math.round(pt.x / 10) * 10 + "px");
            v.style.setProperty("--ty", Math.round(pt.y / 10) * 10 + "px");
          }}
        >
          <defs>
            <pattern
              id="dot"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle r="1.5" cx="5" cy="5" fill="#4b565d" />
            </pattern>
            <path
              id="lap"
              pathLength="1"
              d="M70 265L134 100Q141 77 162 77H367Q402 77 419 103L466 170Q480 192 464 213L395 311Q389 324 379 324H339Q317 324 306 303L270 240Q261 223 245 230L100 308Q49 336 70 265Z"
            />
          </defs>
          <rect width="550" height="400" fill="url(#dot)" />
          <g className="cross" stroke="#04d9e8">
            <path d="M-560 0H560M0 -410V410" />
          </g>
          <g fill="none">
            <use href="#lap" stroke="#202d34" strokeWidth="18" />
            <use
              href="#lap"
              className="trace"
              strokeWidth="4"
              stroke="var(--a)"
            />
          </g>
          <circle r="6" fill="white" opacity="0" className="runner">
            <animateMotion begin="indefinite" dur="5s">
              <mpath href="#lap" />
            </animateMotion>
          </circle>
          {nodes.map(([x, y], i) => (
            <g key={i} className="node" onClick={() => set(i)}>
              <title>{skills[i][0]}</title>
              <circle cx={x} cy={y} r="20" fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={active === i ? 10 : 6}
                fill={active === i ? "var(--a)" : "white"}
              />
              {active === i && (
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  stroke="cyan"
                  fill="none"
                  className="ping"
                />
              )}
            </g>
          ))}
          <text x="290" y="163" textAnchor="middle" fill="white" fontSize="20">
            {skills[active]?.[0] || "Toolkit"}
          </text>
        </svg>
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section id="experience" className="pad dark">
      <div className="eyebrow">Work & education</div>
      <h2 className="reveal">
        My journey<b>.</b>
      </h2>
      <div className="history">
        <div className="rail">
          <i />
        </div>
        {milestones.map(([year, org, role, body]) => (
          <article key={year} className="reveal">
            <strong aria-label={year}>
              {[...year].map((char, i) => (
                <span aria-hidden="true" style={{ "--i": i }} key={i}>
                  {char}
                </span>
              ))}
            </strong>
            <div>
              <div className="caption">{org}</div>
              <h3>{role}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Contact({ subject, setSubject }) {
  function draft(e) {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    location.href =
      "mailto:" +
      contact.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(message + "\n\n" + name + "\n" + email);
  }
  return (
    <footer id="contact" className="pad dark">
      <Contours />
      <div className="two">
        <div>
          <Logo />
          <h2 className="reveal">
            Let’s work
            <br />
            together<b>.</b>
          </h2>
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <br />
          <a href="tel:+8801689444242">+880 168 944 4242</a>
          <Social />
        </div>
        <form onSubmit={draft}>
          <label>
            Name
            <input autoComplete="name" required name="name" />
          </label>
          <label>
            Email
            <input required name="email" type="email" autoComplete="email" />
          </label>
          <label>
            Subject
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </label>
          <label>
            Message
            <textarea required name="message" rows="3" />
          </label>
          <button className="btn">Open email draft</button>
          <p>Review and send in your email app.</p>
        </form>
      </div>
      <div className="end">
        © {new Date().getFullYear()} MD Jamil<a href="#home">Back to top</a>
      </div>
    </footer>
  );
}

function sectionTop(el) {
  return el.id === "home"
    ? 0
    : el.id === "skills"
      ? document.getElementById("home").offsetHeight
      : el.offsetTop;
}
function Tour({ select, stop }) {
  const [step, next] = useState(0),
    [paused, pause] = useState(reduced);
  const steps = [
    "home",
    "ribbon",
    "skills",
    "experience",
    "projects",
    "projects",
    "projects",
    "contact",
  ];
  useEffect(() => {
    if (step >= steps.length) return;
    const ribbon = steps[step] === "ribbon";
    const el = document.getElementById(ribbon ? "skills" : steps[step]);
    if (step >= 4 && step <= 6) select(step - 4);
    window.scrollTo({
      top: sectionTop(el) - (ribbon ? innerHeight * 0.47 : 0),
      behavior: reduced ? "instant" : "smooth",
    });
  }, [step]);
  useEffect(() => {
    if (paused || step >= steps.length) return;
    let timer = setTimeout(() => next((s) => s + 1), 4100);
    return () => clearTimeout(timer);
  }, [paused, step]);
  useEffect(() => {
    function manual(e) {
      if (!e.target.closest?.(".tour")) pause(true);
    }
    function key(e) {
      if (e.key === "Escape") stop();
      else manual(e);
    }
    window.addEventListener("wheel", manual);
    window.addEventListener("pointerdown", manual);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", manual);
      window.removeEventListener("pointerdown", manual);
      window.removeEventListener("keydown", key);
    };
  }, []);
  const done = step === steps.length;
  return (
    <div className="tour">
      <button
        onClick={() => {
          if (done) {
            next(0);
            pause(false);
          } else pause(!paused);
        }}
      >
        {done ? "Replay tour" : paused ? "Resume tour" : "Pause tour"}
      </button>
      <progress max={steps.length} value={Math.min(steps.length, step + 1)} />
      <button onClick={stop}>Exit</button>
    </div>
  );
}
function App() {
  const [index, select] = useState(0),
    [subject, setSubject] = useState(""),
    [tour, setTour] = useState(location.hash === "#tour");
  const last = useRef("");
  useScroll();
  useEffect(() => {
    function navigate(e) {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      const el = document.getElementById(target.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", target.hash);
      window.scrollTo({
        top: sectionTop(el),
        behavior: reduced ? "instant" : "smooth",
      });
      el.focus({ preventScroll: true });
    }
    document.addEventListener("click", navigate);
    document
      .querySelectorAll("section,footer")
      .forEach((el) => (el.tabIndex = -1));
    if (location.hash === "#race") {
      const start = setTimeout(
        () =>
          window.scrollTo({
            top:
              document.getElementById("home").offsetHeight - innerHeight * 0.47,
            behavior: reduced ? "instant" : "smooth",
          }),
        1600,
      );
      return () => {
        clearTimeout(start);
        document.removeEventListener("click", navigate);
      };
    }
    if (location.hash && !tour)
      requestAnimationFrame(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (el) window.scrollTo(0, sectionTop(el));
      });
    return () => document.removeEventListener("click", navigate);
  }, []);
  return (
    <>
      <main>
        <Hero play={() => setTour(true)} />
        <Skills />
        <Experience />
        <Projects
          index={index}
          select={select}
          discuss={(title) => {
            if (!subject || subject === last.current) {
              setSubject(title);
              last.current = title;
            }
          }}
        />
      </main>
      <Contact subject={subject} setSubject={setSubject} />
      {tour && (
        <Tour
          select={select}
          stop={() => {
            setTour(false);
            if (location.hash === "#tour")
              history.replaceState(null, "", location.pathname);
          }}
        />
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
