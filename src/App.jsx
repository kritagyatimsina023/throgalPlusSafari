import React, { useRef, useCallback } from "react";
import { useScrollController } from "./hooks/useScrollController";
import { useParallax } from "./hooks/useParallax";
import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import CinematicSection from "./components/CinematicSection";
import { DATA } from "./constants/data";

export default function App() {
  const bgRefs = useRef([]);
  const indexRef = useRef(0);

  const setCurrentIndex = useCallback((i) => {
    indexRef.current = i;
  }, []);
  const getCurrentIndex = useCallback(() => indexRef.current, []);

  const { register } = useParallax(getCurrentIndex, DATA.length);

  const setBgRef = useCallback(
    (el, i) => {
      bgRefs.current[i] = el;
      if (bgRefs.current.filter(Boolean).length === DATA.length) {
        register(bgRefs.current);
      }
    },
    [register],
  );

  useScrollController(DATA, setCurrentIndex);

  return (
    <main className="bg-black text-white h-screen overflow-hidden">
      <Navbar />
      <ProgressBar data={DATA} />
      {/*
        No overflow-hidden here — the clip-path on each .cinematic-layer
        IS the mask. A parent overflow-hidden would clip the clip-path itself.
        The sections are stacked via z-index set by the scroll controller.
      */}
      <div className="relative h-screen w-full">
        {DATA.map((item, i) => (
          <CinematicSection
            key={item.id}
            item={item}
            ref={(el) => setBgRef(el, i)}
          />
        ))}
      </div>
    </main>
  );
}
