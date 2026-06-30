"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    /*
      FIX #14 — Semantic <nav> already correct. Added aria-label to disambiguate
      if multiple <nav> elements exist on the page (WCAG 1.3.1, 4.1.2).
    */
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 w-full bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Code Hunter — go to homepage">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300">
              {/*
                FIX #15 — Decorative Logo SVG Hidden from AT (WCAG 1.1.1)
                -------------------------------------------------------------
                BEFORE: SVG had no aria-hidden — screen readers may announce it
                        as an unnamed graphic inside the already-labeled link.
                AFTER:  aria-hidden="true" + focusable="false" hides the SVG
                        from AT. The link's aria-label covers its purpose.
              */}
              <svg
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 text-white transform group-hover:scale-110 transition-transform duration-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                />
              </svg>
              <span className="absolute -inset-0.5 rounded-xl bg-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm" />
            </div>
            <span aria-hidden="true" className="text-xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-200">
              Code<span className="text-cyan-400 group-hover:text-white transition-colors duration-200">Hunter</span>
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  /*
                    FIX #16 — Active Link State (WCAG 4.1.2)
                    ------------------------------------------
                    BEFORE: Active state indicated only by color — color alone
                            cannot convey information (WCAG 1.4.1).
                    AFTER:  aria-current="page" programmatically marks the
                            current page for screen readers, independent of color.
                  */
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded ${
                    isActive ? "text-cyan-400" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Section (Search & Action Buttons) */}
          <div className="hidden md:flex items-center gap-5">
            {/*
              FIX #17 — Search Input Label + role="search" (WCAG 1.3.1, 4.1.2)
              -------------------------------------------------------------------
              BEFORE: Input had no <label> or aria-label — relies only on
                      placeholder text which is not a reliable accessible name.
              AFTER:  Visually hidden <label> provides a proper accessible name.
                      role="search" on the wrapper creates a search landmark
                      so screen reader users can jump to search directly.
            */}
            <div role="search" className="relative">
              <label htmlFor="desktop-search" className="sr-only">
                Search articles
              </label>
              <input
                id="desktop-search"
                type="search"
                placeholder="Search articles..."
                className="w-48 xl:w-56 px-4 py-2 text-xs rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 placeholder-neutral-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300"
              />
              {/*
                FIX #18 — Decorative Search Icon Hidden from AT (WCAG 1.1.1)
                ---------------------------------------------------------------
                BEFORE: SVG had no aria-hidden — could be announced as unnamed image.
                AFTER:  aria-hidden="true" + focusable="false" marks it as decorative.
              */}
              <svg
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="absolute right-3.5 top-2.5 w-4 h-4 text-neutral-500 pointer-events-none"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              className="px-5 py-2.5 rounded-full font-medium text-xs text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              Subscribe
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="md:hidden flex items-center">
            {/*
              FIX #19 — aria-expanded + aria-controls on Hamburger (WCAG 4.1.2)
              -------------------------------------------------------------------
              BEFORE: Button had aria-label="Toggle menu" but no aria-expanded
                      or aria-controls — screen readers couldn't tell if the
                      menu was open or closed, or which element it controlled.
              AFTER:  aria-expanded={isOpen} communicates the open/closed state.
                      aria-controls="mobile-menu" links the button to the drawer.
                      aria-label updated to be more descriptive.
            */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {/*
        FIX #20 — Mobile Menu Accessible ID + aria-hidden (WCAG 4.1.2)
        -----------------------------------------------------------------
        BEFORE: The drawer had no id, so aria-controls on the button was
                unmatched. Invisible menu was still in the AT tree.
        AFTER:  id="mobile-menu" matches the button's aria-controls.
                aria-hidden={!isOpen} removes it from the AT tree when closed,
                preventing screen readers from reading hidden links.
      */}
      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-neutral-900 bg-neutral-950 ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "bg-neutral-900 text-cyan-400"
                    : "text-neutral-400 hover:bg-neutral-900/60 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          {/* Mobile Search Box */}
          <div role="search" className="relative px-3 pt-2">
            <label htmlFor="mobile-search" className="sr-only">
              Search articles
            </label>
            <input
              id="mobile-search"
              type="search"
              placeholder="Search articles..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 placeholder-neutral-500 focus:outline-none focus:border-cyan-500/50"
            />
            <svg
              aria-hidden="true"
              focusable="false"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="absolute right-7 top-5 w-4 h-4 text-neutral-500 pointer-events-none"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
}
