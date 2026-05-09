import { useEffect, useRef } from "react";
import gsap from "gsap";

const TRANSITIONS = [
  {
    name: "wipe-up",
    enter: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
      );
    },
    exit: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(0% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.0,
          ease: "power3.inOut",
        },
      );
    },
  },

  {
    name: "iris",
    enter: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(150% at 50% 50%)",
          duration: 1.2,
          ease: "power3.out",
        },
      );
    },
    exit: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "circle(150% at 50% 50%)" },
        { clipPath: "circle(0% at 50% 50%)", duration: 1.0, ease: "power3.in" },
      );
    },
  },

  {
    name: "slash",
    enter: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.15,
          ease: "power4.inOut",
        },
      );
    },
    exit: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
        {
          clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
          duration: 1.0,
          ease: "power4.inOut",
        },
      );
    },
  },
  // 3 — Panel split (centre-out reveal / centre-in collapse)
  {
    name: "split",
    enter: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(0% 50% 0% 50%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out" },
      );
    },
    exit: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: "inset(0% 50% 0% 50%)", duration: 0.95, ease: "expo.in" },
      );
    },
  },
  // 4 — Shutter-down (horizontal bar closes from top)
  {
    name: "shutter",
    enter: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
      );
    },
    exit: (tl, sec) => {
      tl.fromTo(
        sec,
        { clipPath: "inset(0% 0% 0% 0%)" },
        {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.0,
          ease: "power3.inOut",
        },
      );
    },
  },
];

// ─── Text helpers ────────────────────────────────────────────────────────────

function getChars(sec) {
  return sec.querySelectorAll(".char");
}

function animateTextIn(tl, sec, offset = 0) {
  tl.fromTo(
    getChars(sec),
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.022, duration: 0.65, ease: "power3.out" },
    offset,
  );
}

function animateTextOut(tl, sec) {
  tl.to(getChars(sec), {
    y: -16,
    opacity: 0,
    stagger: 0.012,
    duration: 0.4,
    ease: "power2.in",
  });
}

function resetText(sec) {
  gsap.set(getChars(sec), { y: 24, opacity: 0 });
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useScrollController(data, setCurrentIndex) {
  const state = useRef({ current: 0, isAnimating: false, wheelBuffer: 0 });

  useEffect(() => {
    const s = state.current;
    const THRESHOLD = 60;
    let transitionIndex = 0; // cycles through TRANSITIONS array

    function getSections() {
      return document.querySelectorAll(".cinematic-layer");
    }

    function getSection(i) {
      return getSections()[i];
    }

    // Stack sections so current is on top, next is just below it.
    // All others are invisible (z-index 0, no clip interference).
    function stackSections(current, next, dir) {
      getSections().forEach((sec, i) => {
        if (i === current) {
          gsap.set(sec, {
            zIndex: 20,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
          });
        } else if (i === next) {
          gsap.set(sec, {
            zIndex: 10,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
          });
        } else {
          gsap.set(sec, {
            zIndex: 0,
            opacity: 0,
            clipPath: "inset(0% 0% 0% 0%)",
          });
        }
      });
    }

    function goTo(next) {
      if (s.isAnimating) return;
      if (next < 0 || next >= data.length) return;
      s.isAnimating = true;

      const current = s.current;
      const variant = TRANSITIONS[transitionIndex % TRANSITIONS.length];
      transitionIndex++;

      const secCurrent = getSection(current);
      const secNext = getSection(next);

      // Place current on top (z:20), next below (z:10), rest hidden
      stackSections(current, next, next > current ? 1 : -1);

      const tl = gsap.timeline({
        onComplete: () => {
          // After transition: new current owns z:20, clean up old
          gsap.set(secCurrent, {
            zIndex: 0,
            opacity: 0,
            clipPath: "inset(0% 0% 0% 0%)",
          });
          resetText(secCurrent);
          s.current = next;
          s.isAnimating = false;
          setCurrentIndex(next);

          // Update progress bar
          document.querySelectorAll(".prog-index").forEach((el, i) => {
            el.dataset.active = i === next ? "true" : "false";
          });
        },
      });

      // 1. Text on current flies out
      animateTextOut(tl, secCurrent);

      // 2. Current section clips away (the cinematic mask)
      variant.exit(tl, secCurrent);

      // 3. Text on next enters slightly after clip is done
      animateTextIn(tl, secNext, "-=0.3");

      // Reset bg scale/blur for sections coming in (if they were stashed)
      const bgNext = secNext.querySelector(".bg-img");
      gsap.set(bgNext, { scale: 1, filter: "blur(0px)" });
    }

    // ── Init ──────────────────────────────────────────────────────────────
    getSections().forEach((sec, i) => {
      if (i === 0) {
        gsap.set(sec, {
          zIndex: 20,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
        });
        gsap.set(sec.querySelector(".bg-img"), {
          scale: 1,
          filter: "blur(0px)",
        });
      } else {
        gsap.set(sec, { zIndex: 0, opacity: 0 });
        gsap.set(sec.querySelector(".bg-img"), {
          scale: 1,
          filter: "blur(0px)",
        });
        resetText(sec);
      }
    });

    // Entrance for section 0
    const tl0 = gsap.timeline();
    tl0.fromTo(
      getSection(0).querySelector(".bg-img"),
      { scale: 1.06, filter: "blur(8px)" },
      { scale: 1, filter: "blur(0px)", duration: 1.3, ease: "power3.out" },
    );
    animateTextIn(tl0, getSection(0), 0.35);
    gsap.set(getSection(0), { opacity: 1 });

    // ── Wheel ──────────────────────────────────────────────────────────────
    function onWheel(e) {
      e.preventDefault();
      if (s.isAnimating) return;
      s.wheelBuffer += e.deltaY;
      if (Math.abs(s.wheelBuffer) >= THRESHOLD) {
        const dir = s.wheelBuffer > 0 ? 1 : -1;
        s.wheelBuffer = 0;
        goTo(s.current + dir);
      }
    }

    // ── Touch ─────────────────────────────────────────────────────────────
    let touchY = 0;
    function onTouchStart(e) {
      touchY = e.touches[0].clientY;
    }
    function onTouchEnd(e) {
      const dy = touchY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 40 || s.isAnimating) return;
      goTo(s.current + (dy > 0 ? 1 : -1));
    }

    // ── Keyboard ──────────────────────────────────────────────────────────
    function onKey(e) {
      if (s.isAnimating) return;
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        goTo(s.current + 1);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        goTo(s.current - 1);
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart);
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [data]);
}
