import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ImmersiveHero } from "@/components/immersive/immersive-hero";
import { CarShowcase } from "@/components/immersive/car-showcase";
import { FinishStudy } from "@/components/immersive/finish-study";
import { ActionLink } from "@/components/ui/action-link";
import { ServiceDirectory, type StackService } from "@/components/immersive/service-directory";
import { PhotoReveal } from "@/components/immersive/photo-reveal";
import { serviceCatalog, serviceImage, serviceImageAlt } from "@/lib/service-catalog";

const services: StackService[] = serviceCatalog.map((service, index) => ({
  no: String(index + 1).padStart(2, "0"), meta: service.meta, title: service.title,
  text: service.description, href: service.href, image: serviceImage(service), imageAlt: serviceImageAlt(service),
}));

export function EditorialHome() {
  return (
    <main id="main" tabIndex={-1} className="aa-home aa-home-v3 aa-home-v8 aa-cinematic-home">
      <ImmersiveHero />
      <CarShowcase />

      <section id="services" className="aa-services-v3 aa-section" aria-label="Service directory">
        <div className="aa-shell">
          <div className="aa-section-head">
            <div>
              <span className="aa-kicker">The workshop</span>
              <h2>Service & repair.</h2>
            </div>
            <span className="aa-count">{services.length} services</span>
          </div>
          <ServiceDirectory services={services} />
        </div>
      </section>
      <FinishStudy />

      <section className="aa-proof-v3 aa-section-dark aa-workshop-story" aria-label="Workshop introduction">
        <div className="aa-shell aa-home-photo-feature">
          <div className="aa-home-feature-media">
            <PhotoReveal><Image src="/images/showcase/car-workshop.webp" alt="A silver sedan inside a bright automotive workshop" fill unoptimized sizes="(max-width: 760px) calc(100vw - 40px), 55vw" quality={80} /></PhotoReveal>
          </div>
          <div className="aa-home-feature-copy">
            <span className="aa-kicker aa-kicker-light">About the workshop</span>
            <h2>Your car.<br /><em>Our care.</em></h2>
            <p>An independent, multi-brand service centre on Kattoor Road, Irinjalakuda.</p>
            <ActionLink href="/about/">More about us</ActionLink>
          </div>
        </div>
      </section>

      <section className="aa-home-parts aa-section" aria-label="Spare parts">
        <div className="aa-shell aa-home-photo-feature aa-home-photo-feature-reverse">
          <div className="aa-home-feature-media">
            <PhotoReveal><Image src="/images/showcase/parts-detail.webp" alt="Automotive components arranged on a workshop bench" fill unoptimized sizes="(max-width: 760px) calc(100vw - 40px), 55vw" quality={80} /></PhotoReveal>
          </div>
          <div className="aa-home-feature-copy">
            <span className="aa-kicker">OEM / aftermarket</span>
            <h2>The right part.<br /><em>For your car.</em></h2>
            <p>Parts matched to the model, year and variant you drive.</p>
            <Link href="/spare-parts/" className="aa-text-link">Looking for a part? <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
