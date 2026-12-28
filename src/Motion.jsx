import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { outline } from "./profile";
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Suspend expensive drawing when a section leaves the viewport.
function useScene(ref, setup) {
  useEffect(() => {
    const el = ref.current;
    const lowPower = matchMedia(
      "(max-width:760px), (pointer:coarse), (prefers-reduced-motion: reduce)",
    );
    const { frame, dispose } = setup(el);
    const panel = el.closest("section,footer");
    let raf,
      visible = false,
      previous = -100;
    function loop(t) {
      if (
        t - previous > (el.classList.contains("lines") ? 55 : 30) ||
        lowPower.matches
      ) {
        previous = t;
        frame(t);
      }
      if (!lowPower.matches) raf = requestAnimationFrame(loop);
    }
    function refresh() {
      cancelAnimationFrame(raf);
      if (visible && !panel.classList.contains("covered"))
        raf = requestAnimationFrame(loop);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const cover = new MutationObserver(refresh);
    const size = new ResizeObserver(refresh);
    cover.observe(panel, { attributes: true, attributeFilter: ["class"] });
    size.observe(el);
    observer.observe(el);
    lowPower.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      size.disconnect();
      cover.disconnect();
      lowPower.removeEventListener("change", refresh);
      dispose?.();
    };
  }, []);
}
export function Contours() {
  const ref = useRef();
  useScene(ref, (canvas) => {
    const ctx = canvas.getContext("2d");
    return {
      frame(t) {
        const w = canvas.clientWidth,
          h = canvas.clientHeight;
        if (
          canvas.width !== Math.round(w * 1.5) ||
          canvas.height !== Math.round(h * 1.5)
        ) {
          canvas.width = Math.round(w * 1.5);
          canvas.height = Math.round(h * 1.5);
          ctx.scale(1.5, 1.5);
        }
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "#92a5af";
        ctx.lineWidth = 0.8;
        const phase = t * 0.00019;
        for (let row = -16; row < 65; row++) {
          ctx.beginPath();
          for (let x = -4; x < w + 10; x += 9) {
            let u = x / w,
              v = row / 46;
            let y =
              v +
              0.14 * Math.sin(5 * u + v * 3 + phase) +
              0.085 * Math.cos(10 * u - v * 4 + phase * 0.8) +
              0.07 * Math.sin(3 * u + v * 5);
            ctx.lineTo(x, h * y);
          }
          ctx.stroke();
        }
      },
    };
  });
  return <canvas ref={ref} className="lines" aria-hidden="true" />;
}

const compactScreen = matchMedia("(max-width:760px)");
const stillScreen = matchMedia(
  "(prefers-reduced-motion: reduce), (pointer: coarse)",
);
function subscribe(change) {
  const screens = [compactScreen, stillScreen];
  screens.forEach((q) => q.addEventListener("change", change));
  return () => screens.forEach((q) => q.removeEventListener("change", change));
}
export function Portrait() {
  const compact = useSyncExternalStore(subscribe, () => compactScreen.matches);
  const still = useSyncExternalStore(subscribe, () => stillScreen.matches);
  const src = compact ? "./jamil-small.webp" : "./jamil.webp";
  if (compact || still)
    return (
      <svg
        className="portrait still"
        role="img"
        aria-label="MD Jamil"
        viewBox="0 0 540 675"
      >
        <defs>
          <clipPath id="portrait-mask">
            <path clipRule="evenodd" d={outline} />
          </clipPath>
        </defs>
        <image
          href={src}
          width="540"
          height="675"
          clipPath="url(#portrait-mask)"
        />
      </svg>
    );
  return <InteractivePortrait src={src} />;
}
function InteractivePortrait({ src }) {
  const ref = useRef();
  useScene(ref, (canvas) => {
    const c = canvas.getContext("2d"),
      image = new Image();
    const clip = new Path2D(outline);
    const makeLayer = () => {
      let layer = document.createElement("canvas");
      layer.width = 1080;
      layer.height = 1350;
      return layer;
    };
    const mono = makeLayer(),
      etch = makeLayer();
    const m = mono.getContext("2d"),
      g = etch.getContext("2d");
    let ready = false,
      start,
      trail = [],
      shift = 0,
      goal = 0;
    image.onload = () => {
      m.filter = "grayscale(100%) contrast(108%)";
      m.drawImage(image, 0, 0);
      g.drawImage(mono, 0, 0);
      g.globalCompositeOperation = "multiply";
      g.fillStyle = "#25e0ed";
      g.fillRect(0, 0, 1080, 1350);
      g.globalCompositeOperation = "source-over";
      g.fillStyle = "#00192788";
      for (let y = 360; y < 1350; y += 8)
        for (let x = y % 16 ? 4 : 0; x < 1080; x += 8) g.fillRect(x, y, 4, 4);
      ready = true;
      if (reduced) frame(performance.now());
    };
    image.src = src;
    function move(e) {
      if (reduced || e.pointerType === "touch" || window.scrollY > innerHeight)
        return;
      const box = canvas.getBoundingClientRect();
      goal = (e.clientX / innerWidth - 0.5) * 17;
      if (trail.length > 40) trail.shift();
      trail.push({
        x: ((e.clientX - box.left) / box.width) * 1080,
        y: ((e.clientY - box.top) / box.height) * 1350,
        t: performance.now(),
      });
    }
    window.addEventListener("pointermove", move);
    function frame(t) {
      if (!ready) return;
      if (
        t - start > 1530 &&
        (t - start - 1530) % 4200 > 2570 &&
        !trail.length &&
        Math.abs(goal - shift) < 0.05
      )
        return;
      start ??= t;
      shift += (goal - shift) * 0.09;
      canvas.style.transform = "translateX(" + shift + "px)";
      c.clearRect(0, 0, 1080, 1350);
      c.save();
      c.scale(2, 2);
      c.clip(clip, "evenodd");
      c.scale(0.5, 0.5);
      const p = reduced ? 1 : Math.min(1, Math.max(0, (t - start - 80) / 1450));
      c.drawImage(p < 1 ? etch : mono, 0, 0);
      if (p < 1) {
        const y = 300 + p * 1120;
        c.save();
        c.beginPath();
        c.moveTo(0, 0);
        for (let x = 0; x <= 1080; x += 6)
          c.lineTo(
            x,
            y + Math.sin(x * 0.07 + t * 0.012) * 6 + Math.cos(x * 0.18) * 3,
          );
        c.lineTo(1080, 0);
        c.clip();
        c.drawImage(mono, 0, 0);
        c.fillStyle = "#05edff";
        c.shadowColor = "cyan";
        c.shadowBlur = 23;
        c.fillRect(0, y - 12, 1080, 26);
        c.restore();
      } else if (!reduced) {
        // Merge the recent pointer samples into a soft-edged color window.
        trail = trail.filter((a) => t - a.t < 640).slice(-22);
        if (trail.length) {
          g.clearRect(0, 0, 1080, 1350);
          for (let a of trail) {
            const radius = 175 * Math.max(0.01, 1 - (t - a.t) / 640);
            const grad = g.createRadialGradient(a.x, a.y, 0, a.x, a.y, radius);
            grad.addColorStop(0, "black");
            grad.addColorStop(1, "transparent");
            g.fillStyle = grad;
            g.fillRect(a.x - radius, a.y - radius, 2 * radius, 2 * radius);
          }
          g.globalCompositeOperation = "source-in";
          g.drawImage(image, 0, 0);
          g.globalCompositeOperation = "source-over";
          c.drawImage(etch, 0, 0);
        }
        const band = ((t - start - 1530) % 4200) / 2 + 200;
        if (band < 1410) {
          c.strokeStyle = "rgba(0,240,255,.4)";
          c.lineWidth = 2;
          for (let i = 0; i < 6; i++) {
            c.beginPath();
            for (let x = 0; x < 1080; x += 8)
              c.lineTo(x, band - i * 7 + 13 * Math.sin(x * 0.014 + i * 0.16));
            c.stroke();
          }
        }
      }
      c.restore();
    }
    return {
      frame,
      dispose() {
        window.removeEventListener("pointermove", move);
        image.onload = null;
      },
    };
  });
  return (
    <canvas
      ref={ref}
      width="1080"
      height="1350"
      role="img"
      aria-label="MD Jamil"
      className="portrait"
    />
  );
}
