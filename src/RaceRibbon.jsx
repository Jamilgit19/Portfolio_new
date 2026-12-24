import React, { useEffect, useRef } from "react";

// One pass per downward entry. Returning to the hero rearms the scene.
export default function RaceRibbon() {
  const ribbon = useRef(null);
  useEffect(() => {
    const el = ribbon.current,
      car = el.querySelector(".formula");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = innerWidth;
    let armed = true,
      run;
    function assess() {
      const box = el.getBoundingClientRect();
      if (box.top >= innerHeight - 1) {
        armed = true;
        run?.cancel();
        return;
      }
      if (
        !armed ||
        box.top > innerHeight - box.height * 0.92 ||
        box.bottom < 0 ||
        reduced.matches
      )
        return;
      armed = false;
      const distance = el.clientWidth + car.offsetWidth;
      const duration = innerWidth < 680 ? 1750 : 2100;
      const timing = {
        duration,
        easing: "cubic-bezier(.32,0,.62,.88)",
        fill: "none",
      };
      run = car.animate(
        [
          { transform: "translateX(0)", opacity: 1 },
          {
            transform: "translateX(" + distance * 0.94 + "px)",
            opacity: 1,
            offset: 0.94,
          },
          { transform: "translateX(" + distance + "px)", opacity: 0 },
        ],
        timing,
      );
      // Match wheel rotation to distance travelled based on the SVG wheel diameter.
      const turns = distance / ((Math.PI * car.offsetWidth * 100) / 630);
      car
        .querySelectorAll(".rim")
        .forEach((w) =>
          w.animate(
            [
              { transform: "rotate(0turn)" },
              { transform: "rotate(" + turns + "turn)" },
            ],
            timing,
          ),
        );
    }
    function reset(event) {
      if (event?.type === "resize" && innerWidth === width) return;
      width = innerWidth;
      run?.cancel();
      armed = true;
      assess();
    }
    window.addEventListener("scroll", assess, { passive: true });
    window.addEventListener("resize", reset);
    reduced.addEventListener("change", reset);
    assess();
    return () => {
      run?.cancel();
      window.removeEventListener("scroll", assess);
      window.removeEventListener("resize", reset);
      reduced.removeEventListener("change", reset);
    };
  }, []);
  return (
    <div className="track-strip" ref={ribbon} aria-hidden="true">
      <div className="dissolve" />
      <div className="formula">
        <div className="slipstream" />
        <img src="./formula.svg" alt="" width="630" height="150" />
        <span className="rim rear" />
        <span className="rim front" />
      </div>
    </div>
  );
}
