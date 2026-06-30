import { Inter } from "next/font/google";
import Navbar from "./Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

/*
  FIX #28 — Meaningful Page Metadata (WCAG 2.4.2)
  --------------------------------------------------
  BEFORE: title was "Create Next App" (default scaffold boilerplate).
          This is the first thing screen readers announce on page load
          and is critical for users with screen readers and those
          managing multiple browser tabs.
  AFTER:  Descriptive title and meta description reflecting actual content.
*/
export const metadata = {
  title: "Code Hunter — JavaScript, React & Next.js Tutorials",
  description:
    "Explore deep-dive tutorials and premium insights on JavaScript, React, Next.js, Node.js, and modern web development at Code Hunter.",
};

export default function RootLayout({ children }) {
  return (
    /*
      The lang="en" attribute is already present — this is correct (WCAG 3.1.1).
      Screen readers use this to select the correct language/voice profile.
    */
    <html lang="en">
      <body className={inter.className}>
        {/*
          FIX #29 — Skip to Main Content Link (WCAG 2.4.1)
          ---------------------------------------------------
          BEFORE: No skip link existed — keyboard users had to Tab through the
                  entire Navbar on every page before reaching main content.
          AFTER:  A visually hidden skip link is the very first focusable element
                  in the DOM. It becomes visible on focus (focus:not-sr-only).
                  It links to id="main-content" on the <main> element in page.js.
                  This satisfies WCAG 2.4.1 Bypass Blocks (Level A).
        */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-cyan-400 focus:text-neutral-950 focus:rounded-lg focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
        >
          Skip to main content
        </a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
