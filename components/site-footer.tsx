import Link from "next/link";
import { businessFacts } from "@/lib/business-facts";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p><b>Asian Automobiles</b> · {businessFacts.address.area}, {businessFacts.address.city}</p>
        <nav aria-label="Footer">
          <Link href="/services/">Services</Link>
          <Link href="/spare-parts/">Spare parts</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy-policy/">Privacy</Link>
        </nav>
        <p className="muted">© {new Date().getFullYear()} Asian Automobiles. Vehicle and workshop imagery is illustrative.</p>
      </div>
    </footer>
  );
}
