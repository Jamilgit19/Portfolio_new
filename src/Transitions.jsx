import React, { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const mobile = matchMedia("(max-width: 680px), (pointer: coarse)");
const clamp = (x) => Math.min(1, Math.max(0, x));
let scroller;

// Use the unpinned flow positions, even if both panels are stuck at the top.
export function navigateTo(id, { ribbon = false, instant = false } = {}) {
  const section = document.getElementById(id);
  if (!section) return;
  const anchor = document.querySelector('[data-start="' + id + '"]') || section;
  const card = section.classList.contains("work-card");
  const y =
    anchor.getBoundingClientRect().top +
    scrollY -
    (ribbon
      ? innerHeight * 0.69
      : card
        ? Math.max(0, (innerHeight - section.offsetHeight) / 2)
        : 0);
  if (scroller) {
    scroller.scrollTo(y, {
      immediate: instant,
      duration: ribbon ? 1.15 : 1.05,
      easing: (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    });
  } else window.scrollTo({ top: y, behavior: "instant" });
}

export function Layer({ id, children }) {
  return (
    <>
      <div data-start={id} aria-hidden="true" />
      <div className="pin" data-panel={id}>
        {children}
      </div>
    </>
  );
}
export function Flag({ dark = false }) {
  return <canvas aria-hidden="true" className="flag-wipe" data-dark={dark} />;
}

export function Heading({ children }) {
  const lines = children.split("\n");
  return (
    <h2 className="headline" aria-label={children.replace("\n", " ") + "."}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {line.split(" ").map((word, j, words) => (
            <React.Fragment key={j}>
              {j > 0 && " "}
              <span aria-hidden="true">
                {word}
                {i === lines.length - 1 && j === words.length - 1 && <b>.</b>}
              </span>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </h2>
  );
}

// Sample the damped spring once per preset. The browser can then composite
// the individual entrances without a React render or JS timer per letter.
const curves = new Map();
function spring(tension, friction) {
  const key = tension + "/" + friction;
  if (!curves.has(key)) {
    const values = [0];
    let x = 0,
      v = 0;
    for (let ms = 1; ms <= 2000; ms++) {
      v += ((1 - x) * tension - v * friction) * 0.001;
      x += v * 0.001;
      if (ms % 10 === 0) {
        values.push(x);
        if (Math.abs(1 - x) < 0.001 && Math.abs(v) < 0.01) break;
      }
    }
    values[values.length - 1] = 1;
    curves.set(key, values);
  }
  return curves.get(key);
}
function entrances() {
  const active = new Set();
  function play(el, frames, delay) {
    const a = el.animate(frames, {
      duration: (frames.length - 1) * (mobile.matches ? 5 : 10),
      delay: mobile.matches ? Math.min(90, delay * 0.3) : delay,
      fill: "backwards",
    });
    active.add(a);
    a.onfinish = () => active.delete(a);
  }
  function rise(
    el,
    delay = 0,
    travel = 18,
    tension = 170,
    friction = 24,
    unit = "px",
  ) {
    play(
      el,
      spring(tension, friction).map((x) => ({
        opacity: clamp(x),
        transform: "translateY(" + (1 - x) * travel + unit + ")",
      })),
      delay,
    );
  }
  const many = (selector, start, gap, ...args) =>
    document
      .querySelectorAll(selector)
      .forEach((el, i) => rise(el, start + i * gap, ...args));
  many("header", 0, 0, 20, 90, 26);
  many(".identity > :not(.hero-actions)", 180, 85, 20, 90, 26);
  many("aside > .bracket", 900, 110, 20, 90, 26);
  many(".hero-actions", 1500, 0, 20, 90, 26);
  function reveal(entries, observer) {
    for (const { target: el, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(el);
      el.classList.remove("waiting");
      if (el.matches(".headline")) {
        el.querySelectorAll("span").forEach((word, i) =>
          rise(word, i * 110, 0.35, 210, 24, "em"),
        );
      } else if (el.matches("article")) {
        el.querySelectorAll("strong span").forEach((s, i) =>
          rise(s, i * 26, 0.3, 190, 24, "em"),
        );
        rise(el.querySelector(".copy"), 220, 12, 110, 26);
        el.classList.add("arrived");
      } else if (el.matches(".skills-list,form")) {
        [...el.children].forEach((item, i) => rise(item, 80 + i * 85, 14));
      } else rise(el, 0, 18, 150);
    }
  }
  const observer = new IntersectionObserver(reveal, {
    rootMargin: mobile.matches ? "0px 0px 12% 0px" : "0px 0px -8% 0px",
  });
  const rows = new IntersectionObserver(reveal, {
    rootMargin: mobile.matches ? "0px 0px 12% 0px" : "0px 0px -25% 0px",
  });
  const bottom = new IntersectionObserver(reveal);
  bottom.observe(document.querySelector(".end"));
  document
    .querySelectorAll(
      ".headline,.pad > .eyebrow,.skills-list,form,footer .social",
    )
    .forEach((el) => {
      el.classList.add("waiting");
      observer.observe(el);
    });
  document.querySelectorAll(".history article").forEach((el) => {
    el.classList.add("waiting");
    rows.observe(el);
  });
  return () => {
    observer.disconnect();
    rows.disconnect();
    bottom.disconnect();
    document
      .querySelectorAll(".waiting")
      .forEach((el) => el.classList.remove("waiting"));
    for (const a of active) a.cancel();
  };
}

function noise(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function wipe(canvas) {
  const ctx = canvas.getContext("2d");
  const surface = canvas.dataset.dark === "true" ? "#12151a" : "#f7fafb";
  let w,
    h,
    cell,
    previous = -1;
  function resize() {
    const dpr = Math.min(devicePixelRatio, 2);
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (w === width && h === height && canvas.width === Math.round(width * dpr))
      return;
    w = width;
    h = height;
    cell = innerWidth < 640 ? 15 : 24;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previous = -1;
  }
  function draw(progress) {
    const lift = clamp(progress * 2);
    if (lift === previous) return;
    previous = lift;
    ctx.clearRect(0, 0, w, h);
    if (lift === 1) return;
    const rows = Math.ceil(h / cell);
    for (let y = 0; y < rows; y++) {
      const depth = y / Math.max(1, rows - 1) + lift;
      if (depth >= 1) break;
      const solid = depth <= 0.16;
      const fade = 1 - (depth - 0.16) / 0.84;
      for (let x = 0; x * cell < w; x++) {
        if (!solid && ((x + y) % 2 || noise(x, y) > fade)) continue;
        ctx.fillStyle =
          !solid && noise(x + 101, y + 57) < 0.06 ? "#02d2e3" : surface;
        ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
  }
  return { resize, draw };
}

// A single clock drives the dash and head. Sample path curvature to give
// the straights more speed and brake gradually around tighter corners.
function circuit() {
  const map = document.querySelector(".map");
  const lap = map.querySelector("#lap"),
    length = lap.getTotalLength();
  const trace = map.querySelector(".trace"),
    head = map.querySelector(".runner");
  const nodes = [...map.querySelectorAll(".node")];
  const samples = Array.from({ length: 401 }, (_, i) =>
    lap.getPointAtLength((length * i) / 400),
  );
  const markers = nodes.map((n) => {
    const c = n.querySelector("circle");
    const distances = samples.map((pt) =>
      Math.hypot(pt.x - c.cx.baseVal.value, pt.y - c.cy.baseVal.value),
    );
    return distances.indexOf(Math.min(...distances));
  });
  let cost = 0,
    index = 0,
    start;
  const times = samples.map((pt, i) => {
    const a = samples[(i + 394) % 400],
      b = samples[(i + 6) % 400];
    return (cost +=
      1 + 0.24 * Math.hypot(a.x + b.x - 2 * pt.x, a.y + b.y - 2 * pt.y));
  });
  let running = false;
  const observer = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        running = true;
        observer.disconnect();
      }
    },
    { threshold: 0.15 },
  );
  observer.observe(map);
  return {
    frame(t) {
      if (!running) return;
      start ??= t;
      const p = clamp((t - start) / 6000);
      while (index < 400 && times[index + 1] <= cost * p) index++;
      const fraction =
        index === 400
          ? 0
          : clamp(
              (p * cost - times[index]) / (times[index + 1] - times[index]),
            );
      const d = (index + fraction) / 400,
        pt = lap.getPointAtLength(d * length);
      trace.style.strokeDashoffset = 1 - d;
      head.setAttribute("cx", pt.x);
      head.setAttribute("cy", pt.y);
      head.style.opacity = clamp((1 - p) * 30);
      nodes.forEach((node, i) => {
        if (index >= markers[i] && !node.classList.contains("lit"))
          node.classList.add("lit");
      });
      if (p === 1) {
        running = false;
        map.classList.add("finished");
      }
    },
    dispose() {
      observer.disconnect();
      trace.style.strokeDashoffset = "";
      head.style.opacity = "";
      map.classList.remove("finished");
      nodes.forEach((n) => n.classList.remove("lit"));
    },
  };
}

function startMotion() {
  if (motion.matches) return () => {};
  const lenis = new Lenis({
    smoothWheel: true,
    syncTouch: false,
    prevent: (node) => node.tagName === "DIALOG",
  });
  scroller = lenis;
  const stopEntrances = entrances();
  const lap = circuit();
  const layers = [...document.querySelectorAll(".pin")];
  const anchors = [
    document.querySelector('[data-start="skills"]'),
    document.querySelector("#experience"),
    document.querySelector("#projects"),
  ];
  const flags = [...document.querySelectorAll(".flag-wipe")].map(wipe);
  const history = document.querySelector(".history");
  const covers = [];
  const stack = document.querySelector(".stack");
  let viewportWidth = 0,
    viewportHeight = 0;
  // Keep touch scrolling independent of the browser toolbar and keyboard.
  // A width change (including rotation) starts a new layout.
  function measureViewport() {
    if (!mobile.matches || innerWidth !== viewportWidth || !viewportHeight) {
      viewportWidth = innerWidth;
      viewportHeight = innerHeight || 1;
      if (mobile.matches)
        stack.style.setProperty("--panel-vh", viewportHeight + "px");
      else stack.style.removeProperty("--panel-vh");
    }
  }
  const rows = [...history.querySelectorAll("article")];
  let dirty = true,
    raf;
  const invalidate = () => {
    dirty = true;
  };
  function resize() {
    measureViewport();
    // Let a tall panel scroll to its last line before fixing its bottom edge.
    const tops = layers.map((el) =>
      Math.min(0, viewportHeight - el.getBoundingClientRect().height),
    );
    layers.forEach((el, i) => (el.style.top = tops[i] + "px"));
    flags.forEach((f) => f.resize());
    covers.length = 0;
    render();
  }
  function render() {
    dirty = false;
    const vh = viewportHeight,
      phone = mobile.matches;
    const progress = anchors.map((el) => {
      const top = el.getBoundingClientRect().top;
      return top <= 0.5 ? 1 : clamp(1 - top / vh);
    });
    const rail = history.getBoundingClientRect();
    const boxes = rows.map((el) => el.getBoundingClientRect());
    const last = boxes[boxes.length - 1];
    const end = last.top + last.height / 2 - rail.top;
    const read = clamp((vh * 0.5 - rail.top) / Math.max(1, end));
    layers.forEach((el, i) => {
      const p = progress[i],
        panel = el.firstElementChild;
      if (covers[i] === p) return;
      covers[i] = p;
      panel.style.transform = p && !phone ? "scale(" + (1 - p * 0.1) + ")" : "";
      panel.style.setProperty("--shade", p * 0.55);
      panel.classList.toggle("covered", p >= 1);
    });
    flags.forEach((f, i) => f.draw(progress[i]));
    history.style.setProperty("--read", read);
    history.style.setProperty("--rail-length", end + "px");
    rows.forEach((el, i) => {
      const box = boxes[i];
      const travel = 1 - 2 * clamp((vh - box.top) / (vh + box.height));
      el.style.setProperty("--drift", travel);
    });
  }
  const observer = new ResizeObserver(resize);
  [...layers, history, ...anchors.slice(1)].forEach((el) => {
    observer.observe(el);
  });
  resize();
  render();
  lenis.on("scroll", invalidate);
  addEventListener("scroll", invalidate, { passive: true });
  addEventListener("resize", resize);
  function tick(t) {
    lenis.raf(t);
    if (dirty) render();
    lap.frame(t);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    stack.style.removeProperty("--panel-vh");
    stopEntrances();
    lap.dispose();
    lenis.destroy();
    scroller = null;
    removeEventListener("scroll", invalidate);
    removeEventListener("resize", resize);
    layers.forEach((el) => {
      el.style.top = "";
      const panel = el.firstElementChild;
      panel.style.transform = "";
      panel.style.removeProperty("--shade");
      panel.classList.remove("covered");
    });
    rows.forEach((el) => el.style.removeProperty("--drift"));
  };
}
export function useScroll() {
  useLayoutEffect(() => {
    let stop = startMotion();
    function reset() {
      stop();
      stop = startMotion();
    }
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      stop();
    };
  }, []);
}
