import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { businessFacts, phoneTel } from "@/lib/business-facts";

/**
 * Homepage opening (AutoPulse-style studio composition, first portion).
 * Text-only opening: no photographs, videos or decorative media.
 * Every value below comes from lib/business-facts.ts; no marketing claims are added here.
 */
export function ImmersiveHero() {
  return (
    <section className="aa-studio-hero" aria-labelledby="hero-title">

      <div className="aa-shell aa-studio-inner">
        <p className="aa-studio-eyebrow">
          <span>01</span> Multi-brand car service centre in Irinjalakuda
        </p>

        <h1 id="hero-title" className="aa-studio-title">
          <span className="aa-studio-title-main">Precision</span>
          <span className="aa-studio-title-sub">for every drive.</span>
        </h1>


        <div className="aa-studio-action">
          <Link href="/contact/#enquiry" className="aa-studio-primary">
            Book service <ArrowUpRight size={16} />
          </Link>
          <a href={phoneTel} className="aa-studio-secondary">
            Call the workshop
          </a>
        </div>

        <dl className="aa-studio-facts">
          <div>
            <dt>Workshop</dt>
            <dd>{businessFacts.positioning.businessType}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>
              {businessFacts.address.locality}, {businessFacts.address.region}
            </dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>
              {businessFacts.hours}
              {businessFacts.sundayClosed ? ", closed Sundays" : ""}
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              <a href={phoneTel}>{businessFacts.phones.primaryDisplay}</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** The existing hero description, moved below the hero unchanged. */
export function HeroTransition() {
  return (
    <section className="aa-studio-transition" aria-label="About the workshop">
      <div className="aa-shell">
        <p>
          Servicing, repairs, AC, wheel alignment, tyre care and spare parts for cars of many makes —
          from our workshop on Kattoor Road, {businessFacts.address.locality}.
        </p>
      </div>
    </section>
  );
}
