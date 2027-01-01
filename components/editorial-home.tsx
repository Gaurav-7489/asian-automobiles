import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { ImmersiveHero } from "@/components/immersive/immersive-hero";
import { ActionLink } from "@/components/ui/action-link";
import { ServiceDirectory, type StackService } from "@/components/immersive/service-directory";
import { ServiceDesk } from "@/components/immersive/service-desk";
import { serviceCatalog, serviceImage, serviceImageAlt } from "@/lib/service-catalog";
import { businessFacts, directionsHref, landlineTel, phoneTel } from "@/lib/business-facts";
import { HomeEndSections, HomeHelpBand, HomeMiddleSections } from "@/components/home-spec-sections";

const services: StackService[] = serviceCatalog.map((service, index) => ({
  no: String(index + 1).padStart(2, "0"), meta: service.meta, title: service.title,
  text: service.description, href: service.href, image: serviceImage(service), imageAlt: serviceImageAlt(service),
}));

export function EditorialHome() {
  return (
    <main id="main" tabIndex={-1} className="aa-home aa-home-v3 aa-home-v8">
      <ImmersiveHero />

      <section id="services" className="aa-services-v3 aa-section" aria-label="Service directory">
        <div className="aa-shell">
          <div className="aa-section-head">
            <div>
              <span className="aa-kicker">What we do</span>
              <h2>Everything your car needs.<br /><em>From one workshop.</em></h2>
            </div>
            <span className="aa-count">{services.length} services</span>
          </div>
          <ServiceDesk />
          <ServiceDirectory services={services} />
        </div>
      </section>

      <section className="aa-proof-v3 aa-section-dark aa-workshop-story" aria-label="Workshop introduction">
        <div className="aa-shell aa-home-workshop-grid aa-split">
          <div>
            <span className="aa-kicker aa-kicker-light">About the workshop</span>
            <h2>An independent service centre.<br /><em>For cars of every make.</em></h2>
          </div>
          <div className="aa-home-workshop-copy">
            <p>We look after the routine servicing, repairs and maintenance that keep everyday cars running well, and help customers find the spare parts they need. We don’t sell cars — we look after the one you already drive.</p>
            <p className="aa-note">Not a dealership. Cars of many makes.</p>
            <div className="aa-v10-inline-actions"><ActionLink href="/about/">More about us</ActionLink>
            <Link href="/spare-parts/" className="aa-text-link">Looking for a part? <ArrowUpRight size={15} /></Link></div>
          </div>
        </div>
      </section>

      <HomeHelpBand />

      <HomeMiddleSections />

      <section className="aa-location aa-section-dark" aria-label="Workshop location">
        <div className="aa-shell aa-location-grid">
          <div className="aa-location-copy">
            <span className="aa-kicker aa-kicker-light">Find the workshop</span>
            <h2>{businessFacts.address.locality}.<br /><em>Kattoor Road.</em></h2>
            <address style={{ fontStyle: "normal" }}><p>Asian Automobiles, {businessFacts.address.full}.</p></address>
            <p>
              Phone <a href={phoneTel}>{businessFacts.phones.primaryDisplay}</a>
              {" · "}Landline <a href={landlineTel}>{businessFacts.phones.landlineDisplay}</a>
            </p>
            <div className="aa-location-actions">
              <ActionLink href={directionsHref} external>Get directions</ActionLink>
              <a href={phoneTel} className="aa-text-link">Call the workshop <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="aa-home-arrival">
            <MapPin size={24} />
            <span className="aa-kicker aa-kicker-light">Before you set off</span>
            <h3>Near Government Rest House / Canara Bank.</h3>
            <p><Clock3 size={17} /> {businessFacts.hours}. A quick call before you visit helps us plan time for your car.</p>
            <Link href="/contact/" className="aa-text-link">Contact the workshop <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <HomeEndSections />
    </main>
  );
}
