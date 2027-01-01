import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { PageProgressRail } from "@/components/immersive/inner-page-experiences";
import { JsonLd } from "@/components/ui/json-ld";
import { siteUrl } from "@/lib/site";
import type { StoryImage } from "@/lib/service-imagery";
import { PhotoReveal } from "@/components/immersive/photo-reveal";
import { findService, serviceImage, serviceImageAlt } from "@/lib/service-catalog";

export type PageTheme = "about" | "services" | "service" | "mechanical" | "privacy" | "ac" | "wheel" | "tyre" | "parts" | "contact";

type Crumb = { name: string; href?: string };

/** Breadcrumbs (spec 6.2 / 20.3.7) in the template's back-link style, with BreadcrumbList JSON-LD. */
function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...trail];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: siteUrl + c.href } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="back">
      <ArrowLeft size={15} />
      <ol style={{ display: "inline-flex", flexWrap: "wrap", gap: "0 8px", listStyle: "none", margin: 0, padding: 0 }}>
        {all.map((c, i) => (
          <li key={c.name} style={{ display: "inline-flex", gap: 8 }}>
            {i > 0 && <span aria-hidden="true">›</span>}
            {c.href && i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  );
}

/** A concise introduction and a service-specific photograph, with native breadcrumbs. */
export function Frame({
  eyebrow,
  title,
  intro,
  theme,
  serviceId,
  heroImage,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  theme: PageTheme;
  serviceId?: string;
  heroImage?: StoryImage;
  children: ReactNode;
}) {
  const service = findService(serviceId);
  const image: StoryImage | undefined = heroImage ?? (service ? { src: serviceImage(service), alt: serviceImageAlt(service) } :
    theme === "about" ? { src: "/images/photos/service-area.jpg", alt: "A bright vehicle workshop with multiple service bays" } :
    theme === "services" ? { src: "/images/photos/hero-workshop.jpg", alt: "A car in a workshop service bay", position: "right center" } : undefined);
  const trail: Crumb[] = serviceId && serviceId !== "spare-parts"
    ? [{ name: "Services", href: "/services/" }, { name: eyebrow }]
    : [{ name: eyebrow === "Legal" ? "Privacy Policy" : eyebrow }];
  return (
    <main id="main" tabIndex={-1} className={"creative-page immersive-page immersive-page-v9 aa-inner-v10 aa-v11-page theme-" + theme}>
      <PageProgressRail />
      <section className={`creative-head aa-v10-head${image ? " aa-service-hero" : " aa-text-hero"}`}>
        <div className="creative-head-grid" aria-hidden="true" />
        <div className="wrap creative-wrap aa-v10-hero-wrap">
          <Breadcrumbs trail={trail} />
          <div className="aa-v10-hero-layout">
            <div className="creative-heading aa-view-reveal">
              <span className="eyebrow">{eyebrow}</span>
              <h1>{title}</h1>
              {intro && <p>{intro}</p>}
            </div>
            {image && (
              <div className="aa-v10-hero-side aa-v11-hero-side">
                <div className="aa-service-hero-media">
                  <PhotoReveal>
                    <Image src={image.src} alt={image.alt} fill priority unoptimized={image.src.startsWith("/images/showcase/")} quality={80} sizes="(max-width: 1100px) calc(100vw - 48px), 600px" style={{ objectPosition: image.position }} />
                  </PhotoReveal>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <div id="page-content" className="creative-body aa-v10-body">
        {children}
      </div>
    </main>
  );
}
