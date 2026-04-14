"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef([]);
  const carRef = useRef(null);

  useEffect(() => {
    // 1. Initial Load Animation (Fade in & Slide up)
    gsap.fromTo(
      headlineRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    // Stats staggered animation
    gsap.fromTo(
      statsRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2, 
        delay: 0.5,
        ease: "power3.out",
      }
    );

   // 2. Scroll-Driven Animation (Car moving horizontally on scroll)
    gsap.to(carRef.current, {
      x: "120vw", 
      ease: "none", 
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom -100%", 
        scrub: 2.5, // Butter smooth delay 
      },
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="relative w-full min-h-[200vh] bg-black text-white overflow-hidden">
      {/* Hero Section (First Screen) */}
      <section
        ref={heroRef}
        className="relative w-full h-screen flex flex-col items-center justify-center pt-20"
      >
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl font-bold tracking-[0.5em] md:tracking-[1em] text-center uppercase mb-12"
        >
          Welcome Itzfizz
        </h1>

        {/* Stats Section */}
        <div className="flex gap-10 text-center z-10">
          {[
            { value: "99%", label: "Success Rate" },
            { value: "100+", label: "Clients" },
            { value: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div
              key={index}
              ref={(el) => (statsRef.current[index] = el)}
              className="flex flex-col items-center"
            >
              <h2 className="text-3xl font-extrabold text-blue-500">
                {stat.value}
              </h2>
              <p className="text-sm text-gray-400 uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      {/* 1. Main Container (Full Width) */}
<div className="absolute bottom-10 left-0 w-full pointer-events-none">
  
  {/* 2. Moving Wrapper */}
  <div ref={carRef} className="relative flex items-end w-fit">
    
    {/* 3. Smoke (Dhua) */}
    <img 
      src="/smoke-trails-for-missile-3d-render-png.webp" 
      alt="smoke" 
      className="absolute right-[82%] bottom-[-30px] w-[300px] md:w-[600px] opacity-70 pointer-events-none z-0"
    />

    {/* 4. BMW M5 (Gadi) */}
    <img
      src="/BMW-M5.png"
      alt="BMW M5 Blue"
      className="w-[400px] md:w-[700px] relative z-10"
    />
    
  </div>
</div>
      </section>

      <section className="py-20 bg-black text-white px-6 md:px-20">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tighter opacity-80 uppercase">
      The M Power Fleet
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Card 1: BMW M8 Competition */}
      <div className="group bg-[#111] border border-white/10 p-8 rounded-2xl hover:border-blue-500 transition-all duration-500">
        <div className="mb-4">
          <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">Performance King</span>
          <h3 className="text-3xl font-bold mt-2">BMW M8</h3>
        </div>
        <div className="space-y-4 border-t border-white/5 pt-6">
          <div className="flex justify-between">
            <span className="text-gray-400">Top Speed</span>
            <span className="font-bold">305 km/h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">0-100 km/h</span>
            <span className="font-bold">3.2s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Horsepower</span>
            <span className="font-bold">625 HP</span>
          </div>
        </div>
        <button className="mt-8 w-full py-3 bg-white text-black font-bold rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
          EXPLORE SPECS
        </button>
      </div>

      {/* Card 2: BMW M5 CS (Aapki Main Car) */}
      <div className="group bg-[#111] border border-white/10 p-8 rounded-2xl border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500">
        <div className="mb-4">
          <span className="text-red-500 font-mono text-sm tracking-widest uppercase">The Legend</span>
          <h3 className="text-3xl font-bold mt-2">BMW M5 CS</h3>
        </div>
        <div className="space-y-4 border-t border-white/5 pt-6">
          <div className="flex justify-between">
            <span className="text-gray-400">Top Speed</span>
            <span className="font-bold">305 km/h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">0-100 km/h</span>
            <span className="font-bold">3.0s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Horsepower</span>
            <span className="font-bold">635 HP</span>
          </div>
        </div>
        <button className="mt-8 w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
          FEEL THE POWER
        </button>
      </div>

      {/* Card 3: BMW M4 CSL */}
      <div className="group bg-[#111] border border-white/10 p-8 rounded-2xl hover:border-red-500 transition-all duration-500">
        <div className="mb-4">
          <span className="text-yellow-500 font-mono text-sm tracking-widest uppercase">Track Focus</span>
          <h3 className="text-3xl font-bold mt-2">BMW M4 CSL</h3>
        </div>
        <div className="space-y-4 border-t border-white/5 pt-6">
          <div className="flex justify-between">
            <span className="text-gray-400">Top Speed</span>
            <span className="font-bold">307 km/h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">0-100 km/h</span>
            <span className="font-bold">3.7s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Horsepower</span>
            <span className="font-bold">550 HP</span>
          </div>
        </div>
        <button className="mt-8 w-full py-3 bg-white text-black font-bold rounded-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
          TRACK READY
        </button>
      </div>
    </div>
  </div>
</section>
    </main>
  );
}