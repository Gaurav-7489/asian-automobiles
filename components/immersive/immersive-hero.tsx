import Image from "next/image";
import { ArrowDown, Phone } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { businessFacts, phoneTel } from "@/lib/business-facts";
import { StudioMotion } from "./studio-motion";

/** The original studio, shadow and vehicle stay aligned as separate responsive layers. */
export function ImmersiveHero() {
  return (
    <>
      <section className="aa-ap-hero" aria-labelledby="hero-title">
        <Image src="/images/studio/studio-background.jpg" alt="" fill priority sizes="100vw" quality={80} className="aa-ap-background" data-studio-layer="background" />
        <div className="aa-ap-light" aria-hidden="true" />
        <div className="aa-ap-heading">
          <p className="aa-ap-eyebrow">Multi-brand car service centre in {businessFacts.address.locality}</p>
          <h1 id="hero-title">
            <span className="aa-ap-title">Precision</span>
            <span className="aa-ap-tagline">for every drive.</span>
          </h1>
        </div>
        <StudioMotion>
          <Image src="/images/studio/studio-shadow.png" alt="" fill sizes="(max-width: 760px) 130vw, 1360px" quality={75} className="aa-ap-shadow" data-studio-layer="shadow" />
          <Image src="/images/studio/studio-car.png" alt="Dark graphite sedan in a softly lit studio" fill priority sizes="(max-width: 760px) 130vw, 1360px" quality={80} className="aa-ap-car" data-studio-layer="car" />
        </StudioMotion>
        <div className="aa-ap-bottom aa-shell">
          <dl className="aa-ap-facts">
            <div><dt>Workshop</dt><dd>{businessFacts.positioning.businessType}</dd></div>
            <div><dt>Location</dt><dd>{businessFacts.address.locality}, {businessFacts.address.region}</dd></div>
            <div><dt>Hours</dt><dd>{businessFacts.hours}{businessFacts.sundayClosed ? "; Sunday closed" : ""}</dd></div>
            <div><dt>Contact</dt><dd><a href={phoneTel}>{businessFacts.phones.primaryDisplay}</a></dd></div>
          </dl>
          <a className="aa-ap-scroll" href="#services"><span>Explore our services</span><ArrowDown size={16} /></a>
        </div>
      </section>
      <section className="aa-ap-intro aa-section-dark" aria-label="About the workshop">
        <div className="aa-shell aa-ap-intro-grid">
          <p>
            Servicing, repairs, AC, wheel alignment, tyre care and spare parts for cars of many makes —
            from our workshop on Kattoor Road, {businessFacts.address.locality}.
          </p>
          <div className="aa-ap-intro-actions">
            <ActionLink href="/contact/#enquiry">Book service</ActionLink>
            <ActionLink href={phoneTel} tone="ghost" icon={<Phone size={16} />}>Call the workshop</ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
