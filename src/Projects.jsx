import React, { useState, useRef, useEffect } from "react";
import { Flag, Heading } from "./Transitions";
import { projects, contact } from "./profile";
import "./work.css";

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M3 13 13 3M4 3h9v9" />
    </svg>
  );
}
function Links({ item }) {
  return (
    <div className="work-links">
      <a
        href={contact.github + "/" + item.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.title + " on GitHub"}
      >
        GitHub <Arrow />
      </a>
      {item.live && (
        <a
          href={item.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Visit " + item.title + " live site"}
        >
          Live site <Arrow />
        </a>
      )}
    </div>
  );
}
const media = (item, ext) => "./work/" + item.id + "." + ext;
function Clip({ item, playing }) {
  const video = useRef(null);
  useEffect(() => {
    const el = video.current;
    if (playing) el.play().catch(() => {});
    else el.pause();
  }, [playing]);
  return (
    <video
      ref={video}
      muted
      loop
      playsInline
      preload="none"
      poster={media(item, "jpg")}
      src={media(item, "mp4")}
      aria-hidden="true"
    />
  );
}

export default function Projects({ featured, discuss }) {
  const grid = useRef(null),
    dialog = useRef(null);
  const [selected, open] = useState(null),
    [hover, point] = useState(null);
  const [auto, toggle] = useState(
    () =>
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !navigator.connection?.saveData,
  );
  const [visible, setVisible] = useState([]);
  useEffect(() => {
    const el = grid.current;
    const tiles = Array.from(el.children);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (reduced.matches) toggle(false);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = new Set(prev);
          entries.forEach((e) =>
            e.intersectionRatio >= 0.38
              ? next.add(e.target.id)
              : next.delete(e.target.id),
          );
          return [...next];
        });
      },
      { threshold: [0, 0.38] },
    );
    tiles.forEach((t) => observer.observe(t));
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);
  const active = hover || featured;
  return (
    <section id="projects" className="pad">
      <Flag dark />
      <div className="eyebrow">
        Project gallery / {String(projects.length).padStart(2, "0")}
      </div>
      <div className="work-head">
        <Heading>Selected work</Heading>
        <button className="motion-switch" onClick={() => toggle((v) => !v)}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={auto ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1v10l9-5z"} />
          </svg>
          {auto ? "Pause previews" : "Play previews"}
        </button>
      </div>
      <div ref={grid} className="work-grid">
        {projects.map((item) => {
          const key = "work-" + item.id;
          const playing =
            auto &&
            !selected &&
            visible.includes(key) &&
            (!active || key === active);
          return (
            <div
              className={"work-card" + (active === key ? " is-active" : "")}
              key={key}
              id={key}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") point(key);
              }}
              onPointerLeave={() => point(null)}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) point(key);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) point(null);
              }}
            >
              <button
                className="work-screen"
                onClick={() => open(item)}
                aria-label={"Watch " + item.title + " promo"}
                aria-haspopup="dialog"
              >
                <Clip item={item} playing={playing} />
                <span className="work-expand" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 8V3H8M12 3H17V8M17 12V17H12M8 17H3V12" />
                  </svg>
                </span>
              </button>
              <div className="work-info">
                <div>
                  <h3>{item.title}</h3>
                  <div className="work-type">{item.type}</div>
                </div>
                <Links item={item} />
              </div>
            </div>
          );
        })}
      </div>
      <dialog
        className="work-modal"
        ref={dialog}
        aria-labelledby="work-title"
        onClose={() => {
          open(null);
          point(null);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <div>
            <div className="work-bar">
              <h3 id="work-title">{selected.title}</h3>
              <button
                onClick={() => dialog.current.close()}
                aria-label="Close preview"
              >
                ×
              </button>
            </div>
            <video
              key={selected.id}
              aria-label={selected.title + " promo"}
              autoPlay
              muted
              playsInline
              controls
              poster={media(selected, "jpg")}
              src={media(selected, "mp4")}
            />
            <div className="work-summary">
              <p>{selected.body}</p>
              <div className="work-actions">
                <Links item={selected} />
                <a
                  href="#contact"
                  onClick={() => {
                    discuss(selected.title);
                    dialog.current.close();
                  }}
                >
                  Discuss project <Arrow />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
