// app/components/FeatureHighlight.js
"use client";
import React from "react";

/**
 * FeatureHighlight – a simple accessible component showcasing a highlighted feature.
 * Uses semantic <section> with an accessible heading, description and a call‑to‑action button.
 */
export default function FeatureHighlight() {
  return (
    <section
      aria-labelledby="feature-highlight-title"
      className="w-full max-w-6xl my-12 p-8 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
    >
      <h2 id="feature-highlight-title" className="text-3xl font-bold mb-4">
        Explore the New Feature
      </h2>
      <p className="mb-6 text-lg">
        Discover how our advanced search and AI‑assisted code analysis can boost your productivity.
      </p>
      <a
        href="/features"
        className="inline-block px-6 py-3 bg-white text-indigo-800 font-medium rounded-full hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
      >
        Learn More
      </a>
    </section>
  );
}
