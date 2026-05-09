import React, { forwardRef } from "react";

const CinematicSection = forwardRef(function CinematicSection({ item }, bgRef) {
  const splitText = (text) =>
    text.split(" ").map((word, i) => (
      <span key={i} className="inline-block overflow-hidden mr-3">
        <span className="char inline-block">{word}</span>
      </span>
    ));

  return (
    <section
      className="cinematic-layer absolute inset-0 w-full h-full flex items-center justify-center"
      // clip-path is animated on this element by the scroll controller
      style={{ willChange: "clip-path, opacity" }}
    >
      {/*
        bg-wrap is oversized (-5%) so parallax translations never
        expose hard edges. The clip-path on the parent masks the overflow.
      */}
      <div className="absolute -inset-[5%] overflow-hidden">
        <div
          ref={bgRef}
          className="bg-img absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${item.img})` }}
        >
          <div className="absolute inset-0 bg-black/45" />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 pointer-events-none">
        <span className="char block text-xs tracking-[0.6em] text-zinc-400 mb-6 uppercase">
          {item.subtitle}
        </span>
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-none">
          {splitText(item.title)}
        </h2>
        <p className="text-zinc-300 text-lg font-light max-w-xl mx-auto italic">
          {splitText(item.desc)}
        </p>
      </div>
    </section>
  );
});

export default CinematicSection;
