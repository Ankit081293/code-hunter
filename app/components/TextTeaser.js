"use client";

import React from "react";
import Image from "next/image";

export default function TextTeaser() {
  const handleButtonClick = () => {
    alert("Teaser button clicked!");
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-8 rounded-3xl bg-neutral-900 border border-neutral-800 my-8">
      {/*
        FIX #1 — Heading Hierarchy (WCAG 1.3.1)
        ----------------------------------------
        BEFORE: <h5> was used directly after <h2>, skipping h3 and h4 entirely.
        AFTER:  Replaced <h5> with a <p> styled identically. The visual design
                is preserved; the document outline is now logically correct.
      */}
      <h2 className="text-2xl font-bold text-white mb-2">Spotlight Teaser</h2>
      <p
        className="text-xs uppercase tracking-widest text-cyan-500 mb-4"
        aria-label="Category: Special Technical Feature"
      >
        Special Technical Feature
      </p>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/*
          FIX #2 — Meaningful Alt Text (WCAG 1.1.1)
          -------------------------------------------
          BEFORE: alt="image" — generic and meaningless for screen readers.
          AFTER:  Descriptive alt that conveys the image subject/context.
        */}
        <div className="relative w-full md:w-1/3 h-48 rounded-2xl overflow-hidden bg-neutral-950">
          <Image
            src="/images/slide2.png"
            alt="Abstract illustration of secure Node.js API architecture and cybersecurity concepts"
            fill
            className="object-cover"
          />
        </div>

        <div className="w-full md:w-2/3">
          <h3 className="text-xl font-bold text-white mb-3">
            Why Developer Tools are Evolving
          </h3>

          {/*
            FIX #3 — Color Contrast (WCAG 1.4.3)
            --------------------------------------
            BEFORE: text-neutral-700 (~#404040) on bg-neutral-900 (~#171717)
                    Estimated contrast ratio: ~2.3:1 — FAILS AA (requires 4.5:1)
            AFTER:  text-neutral-300 (~#D4D4D4) on bg-neutral-900 (~#171717)
                    Estimated contrast ratio: ~10.7:1 — PASSES AA
          */}
          <p className="text-neutral-300 text-sm mb-6 leading-relaxed">
            Modern compiler toolchains, advanced hot-reloading configurations,
            and AI-assisted agent extensions are completely restructuring the
            local coding ecosystem. Understanding these pipelines can speed up
            development cycles by over 300%.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            {/*
              FIX #4 — Keyboard-Inaccessible Button (WCAG 2.1.1, 4.1.2)
              -------------------------------------------------------------
              BEFORE: <div onClick={...}> — not focusable, not keyboard operable,
                      invisible to screen readers as an interactive control.
              AFTER:  Native <button type="button"> — inherently focusable,
                      keyboard operable (Enter + Space), announced as "button"
                      by all screen readers. type="button" prevents accidental
                      form submission if ever wrapped in a form.
            */}
            <button
              type="button"
              onClick={handleButtonClick}
              className="px-5 py-2.5 rounded-full text-xs font-semibold bg-cyan-400 text-neutral-950 hover:bg-cyan-300 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900"
            >
              Reveal Secrets
            </button>

            {/*
              FIX #5 — Descriptive Link Text + New Tab Warning (WCAG 2.4.4, 2.4.6)
              -----------------------------------------------------------------------
              BEFORE: Link text was "Click Here" — meaningless out of context.
                      No indication the link opens in a new tab.
              AFTER:  Descriptive visible text "Explore Next.js Documentation".
                      aria-label adds "(opens in new tab)" for screen readers.
                      This satisfies both 2.4.4 (Link Purpose) and 2.4.6 (Labels).
            */}
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore Next.js Documentation (opens in new tab)"
              className="text-xs text-neutral-400 hover:text-neutral-200 underline decoration-dotted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded"
            >
              Explore Next.js Documentation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
