import { useEffect, useRef } from "react";
import gsap from "gsap";

const MAX_SHIFT = 40; // px — raise for more drama, lower for subtlety

export function useParallax(getCurrentIndex, sectionCount) {
  const quickTos = useRef([]); // one [moveX, moveY] pair per section

  // Call once after sections mount to register quickTo setters
  function register(bgElements) {
    quickTos.current = bgElements.map((bg) => ({
      x: gsap.quickTo(bg, "x", { duration: 1.6, ease: "power3.out" }),
      y: gsap.quickTo(bg, "y", { duration: 1.6, ease: "power3.out" }),
    }));
  }

  useEffect(() => {
    function onMouseMove(e) {
      const idx = getCurrentIndex();
      if (idx >= sectionCount || !quickTos.current[idx]) return;

      // Normalise to -1 → +1 from viewport centre
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      // Inverted: image moves opposite to cursor = depth/parallax illusion
      quickTos.current[idx].x(nx * -MAX_SHIFT);
      quickTos.current[idx].y(ny * -MAX_SHIFT);
    }

    function onMouseLeave() {
      const idx = getCurrentIndex();
      if (!quickTos.current[idx]) return;
      // Smoothly return to centre
      quickTos.current[idx].x(0);
      quickTos.current[idx].y(0);
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [getCurrentIndex, sectionCount]);

  return { register };
}
