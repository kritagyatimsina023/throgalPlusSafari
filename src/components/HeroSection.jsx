import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const HeroSection = () => {
  const container = useRef();

  useGSAP(
    () => {
      // Entrance animations
      const tl = gsap.timeline();
      tl.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
      }).from(
        ".hero-sub",
        {
          opacity: 0,
          duration: 1,
        },
        "-=1",
      );

      // Scroll-away effect
      gsap.to(".hero-bg", {
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        scale: 1.5,
        opacity: 0,
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Hero Background */}
      <div className="hero-bg absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=2000"
          alt="Hero Landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4">
        <p className="hero-sub text-sm tracking-[1em] text-zinc-400 mb-6 uppercase">
          Rosinski / Van Hamme
        </p>
        <h1 className="hero-title text-7xl md:text-9xl font-black tracking-tighter uppercase mb-8">
          THORGAL
        </h1>
        <button className="px-10 py-4 bg-white text-black text-xs font-bold tracking-[0.3em] uppercase hover:bg-zinc-200 transition-colors">
          Découvrir
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
        <span className="text-[10px] tracking-[0.4em] uppercase">
          Scroll to explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
