import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Asian Automobiles",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="not-found">
      <p className="eyebrow">404 / Wrong turn</p>
      <h1>This page isn’t here.</h1>
      <div><Link className="button" href="/">Back to the homepage</Link></div>
    </main>
  );
}
