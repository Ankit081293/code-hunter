"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "/images/slide1.png",
    title: "Master Modern JavaScript",
    description:
      "Explore deep-dive tutorials on ES6+, asynchronous programming, and advanced functional JS concepts to elevate your coding skills.",
    tag: "JavaScript",
    tagColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  },
  {
    id: 2,
    image: "/images/slide2.png",
    title: "Secure & Scale Your Architectures",
    description:
      "Learn industry-standard guidelines for cybersecurity, Node.js API hardening, and robust microservices orchestration.",
    tag: "Node & Security",
    tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  },
  {
    id: 3,
    image: "/images/slide3.png",
    title: "Next-Gen AI & Neural Networks",
    description:
      "Integrate predictive models, neural connections, and edge computing layers into modern high-performance web applications.",
    tag: "AI & Neural Networks",
    tagColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  },
];

/*
  FIX #6 — Pause/Play Icon Components (WCAG 2.2.2)
  --------------------------------------------------
  Simple inline SVG icons for the pause/play toggle button.
  Both are aria-hidden because the parent button has its own aria-label.
*/
function PauseIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-4 h-4"
    >
      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-4 h-4"
    >
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  // Handle Autoplay
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  return (
    /*
      FIX #7 — Carousel Landmark Roles & Region Label (WCAG 1.3.1, 4.1.2)
      ----------------------------------------------------------------------
      BEFORE: Plain <div> with no semantic role or label.
      AFTER:  role="region" identifies this as a named landmark.
              aria-label provides a human-readable name for the region.
              aria-roledescription="carousel" tells screen readers this is
              a carousel widget, a widely supported ARIA pattern.
    */
    <div
      className="relative w-full max-w-6xl mx-auto h-[350px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl group border border-white/10 bg-neutral-900"
      role="region"
      aria-label="Featured content carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/*
        FIX #8 — Live Region for Slide Changes (WCAG 4.1.3)
        ------------------------------------------------------
        BEFORE: No announcement when slide content changes.
        AFTER:  aria-live="polite" announces the current slide title after
                the user-triggered or auto transition completes.
                aria-atomic="true" ensures the full message is read as one unit.
                "sr-only" hides it visually but keeps it in the AT tree.
      */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Slide {current + 1} of {slides.length}: {slides[current].title}
      </div>

      {/* Slides Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => {
          const isActive = index === current;
          return (
            /*
              FIX #9 — Slide Group Role (WCAG 1.3.1, 4.1.2)
              -------------------------------------------------
              BEFORE: Plain <div> with no semantic identity.
              AFTER:  role="group" groups the slide content.
                      aria-roledescription="slide" names the group type.
                      aria-label provides a unique name per slide.
                      aria-hidden on inactive slides prevents screen readers
                      from reading off-screen content.
            */
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/20 z-20" />

              {/*
                FIX #10 — Slide Image Alt Text (WCAG 1.1.1)
                ----------------------------------------------
                BEFORE: alt was set to slide.title which is decorative in context
                        since the title is already displayed as visible text below.
                AFTER:  alt="" marks the image as decorative. The visible caption
                        (tag + title + description) conveys all the information,
                        so the image is purely presentational here.
              */}
              <Image
                src={slide.image}
                alt=""
                role="presentation"
                fill
                priority={index === 0}
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />

              {/* Captions */}
              <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 z-30 max-w-xl pr-6">
                <div
                  className={`inline-block mb-3 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full border bg-neutral-950/60 transition-all duration-700 delay-100 ${
                    slide.tagColor
                  } ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                >
                  {slide.tag}
                </div>
                <h2
                  className={`text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-3 transition-all duration-700 delay-200 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  {slide.title}
                </h2>
                <p
                  className={`text-sm md:text-base text-neutral-300 transition-all duration-700 delay-300 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  {slide.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Controls - Left & Right Arrows */}
      {/*
        FIX #11 — Arrow Button Discoverability for Keyboard Users (WCAG 2.4.3)
        ------------------------------------------------------------------------
        BEFORE: opacity-0 with only group-hover:opacity-100 — invisible to
                keyboard users until they accidentally Tab into them.
        AFTER:  opacity-30 base makes buttons discoverable. They reach full
                opacity on hover and on focus-visible, with a clear focus ring.
                SVGs are aria-hidden since the button has its own aria-label.
      */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white border border-white/10 transition-all duration-300 opacity-30 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900/80 -translate-x-2 group-hover:translate-x-0"
        aria-label="Previous slide"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white border border-white/10 transition-all duration-300 opacity-30 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900/80 translate-x-2 group-hover:translate-x-0"
        aria-label="Next slide"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/*
        FIX #12 — Pause/Play Control for Auto-Rotating Carousel (WCAG 2.2.2)
        -----------------------------------------------------------------------
        BEFORE: No keyboard-accessible pause mechanism. Mouse hover paused it,
                but keyboard and screen reader users had no control.
        AFTER:  Explicit Pause/Play toggle button. Keyboard users can Tab to it
                and toggle autoplay with Enter or Space. aria-label updates
                dynamically to reflect the current state.
      */}
      <button
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? "Pause slideshow autoplay" : "Resume slideshow autoplay"}
        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-white border border-white/10 transition-all duration-300 opacity-30 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900/80"
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      {/* Slide Navigation Dots */}
      <div
        className="absolute bottom-6 right-6 md:bottom-8 md:right-12 z-40 flex items-center space-x-2.5"
        role="tablist"
        aria-label="Slide navigation"
      >
        {slides.map((slide, index) => (
          /*
            FIX #13 — Active Slide State Indicator (WCAG 4.1.2)
            ------------------------------------------------------
            BEFORE: No aria-current or aria-pressed — screen readers cannot tell
                    which slide is currently active.
            AFTER:  aria-current="true" on the active dot communicates the
                    current selection state to screen readers.
                    aria-label now includes the slide title for extra context.
          */
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 ${
              index === current
                ? "w-8 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                : "w-2.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            aria-current={index === current ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
