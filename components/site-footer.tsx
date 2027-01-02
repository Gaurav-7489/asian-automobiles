import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { businessFacts } from "@/lib/business-facts";

export function SiteFooter() {
  return (
    <footer className="aa-footer">
      <div className="aa-shell">
        <div className="aa-footer-top">
          <div>
            <Link href="/" className="aa-brand aa-footer-brand">
              <span className="aa-brand-mark">AA</span>
              <span className="aa-brand-name">Asian<br />Automobiles</span>
            </Link>
            <p>Multi-brand car care.</p>
          </div>

          <div className="aa-footer-nav">
            <span>Explore</span>
            <Link href="/">Home <ArrowUpRight size={13} /></Link>
            <Link href="/about/">About <ArrowUpRight size={13} /></Link>
            <Link href="/services/">Services <ArrowUpRight size={13} /></Link>
            <Link href="/spare-parts/">Spare Parts <ArrowUpRight size={13} /></Link>
          </div>

          <div className="aa-footer-contact">
            <span>Workshop</span>
            <p>Kattoor Road<br />{businessFacts.address.locality}, {businessFacts.address.region}</p>
            <Link href="/contact/">Contact & location <ArrowUpRight size={13} /></Link>
          </div>
        </div>

        <div className="aa-footer-wordmark">Asian Automobiles</div>

        <div className="aa-footer-bottom">
          <span>© {new Date().getFullYear()} Asian Automobiles</span>
          <span>{businessFacts.address.locality} / {businessFacts.address.region} / India</span>
          <Link href="/privacy-policy/">Privacy Policy <ArrowUpRight size={12} /></Link>
        </div>
      </div>
    </footer>
  );
}
