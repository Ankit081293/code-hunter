"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import ImageSlider from "./components/ImageSlider";
import TextTeaser from "./components/TextTeaser";
import FeatureHighlight from "./components/FeatureHighlight";

export default function Home() {
  const [jsondata, setJsonData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/blogsApi/getAllBlogs/api")
      .then((response) => response.json())
      .then((data) => {
        setJsonData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching blogs:", error);
        setLoading(false);
      });
  }, []);

  return (
    /*
      FIX #21 — id="main-content" on <main> (WCAG 2.4.1)
      ------------------------------------------------------
      BEFORE: <main> had no id — the skip link in layout.js had no target.
      AFTER:  id="main-content" provides the skip link anchor target so
              keyboard users can bypass the navigation block.
    */
    <main
      id="main-content"
      className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-start px-4 md:px-12 py-10"
    >
      {/* Hero Section */}
      <div className="w-full max-w-6xl text-center md:text-left mb-10 mt-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Code Hunter
          </h1>
          <p className="text-base md:text-lg text-neutral-400 max-w-2xl">
            Unlocking the code to modern development. Explore deep-dives,
            premium tutorials, and insights into JavaScript, React, Next.js,
            and Node.js.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/*
            FIX #22 — Remove <button> nested inside <Link> (WCAG 4.1.2)
            ---------------------------------------------------------------
            BEFORE: <Link><button>Get in Touch</button></Link>
                    Nesting interactive elements is invalid HTML. Screen readers
                    announce "link containing button" — ambiguous semantics.
                    Keyboard behavior (Enter vs Space) is inconsistent.
            AFTER:  A single <Link> styled to look like a button. Semantically
                    a link (navigates to /contact). No nested interactives.
                    Fully keyboard accessible with visible focus ring.
          */}
          <Link
            href="/contact"
            className="inline-block px-6 py-3 rounded-full font-medium text-sm text-neutral-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      {/* Premium Image Slider Section */}
      <div className="w-full max-w-6xl mb-16">
        <ImageSlider />
      </div>

      {/* Text Teaser */}
      <TextTeaser />

      {/* Latest Articles Section */}
      <div className="w-full max-w-6xl mb-16">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-8">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
            Latest Articles
          </h2>
          {/*
            FIX #23 — Post Count Status (WCAG 4.1.3)
            -------------------------------------------
            BEFORE: Post count was a plain <span> — screen readers had no
                    context that this was a status/count.
            AFTER:  aria-live="polite" makes it a live region so screen readers
                    announce the count after data loads. aria-label provides
                    a clear label for the value.
          */}
          <span
            aria-live="polite"
            aria-label={`${jsondata.length} posts available`}
            className="text-xs text-neutral-500 uppercase tracking-wider"
          >
            {jsondata.length} Posts Available
          </span>
        </div>

        {loading ? (
          /*
            FIX #24 — Accessible Loading State (WCAG 4.1.3)
            --------------------------------------------------
            BEFORE: Spinner had no accessible label — screen readers saw only
                    an anonymous spinning div with no context.
            AFTER:  role="status" marks it as a live status region.
                    aria-label="Loading articles, please wait" is announced
                    immediately when the spinner appears.
                    The visible spinner div gets aria-hidden so AT only reads
                    the role/label, not an unnamed graphic.
          */
          <div
            role="status"
            aria-label="Loading articles, please wait"
            className="flex justify-center items-center h-48"
          >
            <div
              aria-hidden="true"
              className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"
            />
          </div>
        ) : (
          /*
            FIX #25 — Article Grid as Semantic List (WCAG 1.3.1)
            -------------------------------------------------------
            BEFORE: Article cards were in a plain <div> grid — no semantic
                    list relationship between the cards.
            AFTER:  <ul> + <li> wraps the card grid. Screen readers announce
                    "list of N items" giving users a sense of scale and
                    allowing list-navigation shortcuts (NVDA: L key).
                    CSS grid is applied on <ul> directly — visuals unchanged.
          */
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
            {jsondata.map((info) => (
              <li key={info.id}>
                <article className="group relative flex flex-col justify-between p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 hover:border-neutral-700/60 hover:bg-neutral-900 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 overflow-hidden h-full">
                  {/* Background card gradient accent on hover */}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider rounded-md bg-neutral-800 text-neutral-400 border border-neutral-700">
                        Article
                      </span>
                      <span className="text-xs text-neutral-500">
                        By {info.author || "Guest Developer"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">
                      {info.title}
                    </h3>
                    <p className="text-sm text-neutral-400 line-clamp-3 mb-6">
                      {info.content}
                    </p>
                  </div>

                  {/*
                    FIX #26 — Descriptive "Read Post" Links (WCAG 2.4.4)
                    --------------------------------------------------------
                    BEFORE: All "Read Post" links had identical text — screen
                            reader users navigating by links list saw multiple
                            identical "Read Post" entries with no way to
                            distinguish them.
                    AFTER:  aria-label="Read post: {title}" makes each link
                            uniquely identifiable. Visible text is unchanged.
                            Arrow SVG is aria-hidden (decorative).
                  */}
                  <Link
                    href={`/blog/${info.key}?id=${info.id}`}
                    className="mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded"
                    aria-label={`Read post: ${info.title}`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">
                      Read Post
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer / Info Section */}
      <footer className="w-full max-w-6xl mt-auto pt-8 border-t border-neutral-900 text-center text-neutral-600 text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Code Hunter. All rights reserved.</p>
        <p className="flex items-center gap-1 justify-center">
          Powered by
          {/*
            FIX #27 — Ensure footer logo alt is meaningful (WCAG 1.1.1)
            --------------------------------------------------------------
            BEFORE: alt="Next.js" is correct — this is kept as-is since it
                    identifies the technology brand clearly.
            AFTER:  No change needed; adding aria-hidden if purely decorative,
                    but here it's informational so the alt is preserved.
          */}
          <Image
            src="/next.svg"
            alt="Next.js"
            width={50}
            height={10}
            className="opacity-50 invert"
          />
        </p>
      </footer>
    </main>
  );
}
