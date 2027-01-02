import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { businessFacts, phoneTel } from "@/lib/business-facts";
import { pageMeta, type PageKey } from "@/lib/page-meta";
import { contactHref, findService } from "@/lib/service-catalog";
import { serviceContent, type Photo } from "@/lib/service-content";
import { siteUrl } from "@/lib/site";
import { Figure } from "@/components/figure";
import { ServiceGrid } from "@/components/service-grid";
import { ServiceContext } from "@/components/service-context";
import { Visit } from "@/components/visit";
import { JsonLd } from "@/components/ui/json-ld";

function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {all.map((crumb, i) => (
          <li key={crumb.name}>{crumb.href && i < all.length - 1 ? <Link href={crumb.href}>{crumb.name}</Link> : <span aria-current="page">{crumb.name}</span>}</li>
        ))}
      </ol>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: siteUrl + c.href } : {}) })),
      }} />
    </nav>
  );
}

function PageHead({ trail, title, summary, photo, children }: { trail: { name: string; href?: string }[]; title: string; summary: string; photo?: Photo; children?: ReactNode }) {
  return (
    <section className={`page-head${photo ? " has-photo" : ""}`}>
      <div className="shell">
        <Breadcrumbs trail={trail} />
        <div className="page-head-grid">
          <div>
            <h1>{title}</h1>
            <p className="lead">{summary}</p>
            {children}
          </div>
          {photo && (
            <div className="frame page-head-photo">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 899px) 100vw, 760px" quality={82} style={{ objectPosition: photo.position }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ServicePage({ id }: { id: string }) {
  const page = serviceContent[id];
  const service = findService(id)!;
  const parts = id === "spare-parts";
  return (
    <>
      <PageHead
        trail={parts ? [{ name: page.heading }] : [{ name: "Services", href: "/services/" }, { name: page.heading }]}
        title={page.heading}
        summary={page.summary}
        photo={page.hero}
      >
        <div className="actions">
          <a className="button" href={phoneTel}><Phone size={16} aria-hidden="true" /> Call about {parts ? "a part" : "this"}</a>
          <Link className="button button-ghost" href={contactHref(service.id)}>Location &amp; hours</Link>
        </div>
      </PageHead>

      <section className="section" aria-labelledby="scope-title">
        <div className="shell scope">
          <div>
            <h2 id="scope-title">{parts ? "Finding the right fit" : "What it covers"}</h2>
            <ul className="included">{page.included.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="support">
            {page.support.map((photo) => <Figure key={photo.src} photo={photo} sizes="(max-width: 699px) 100vw, 420px" />)}
          </div>
        </div>
      </section>

      <section className="section section-tight" aria-labelledby="details-title">
        <div className="shell narrow">
          <h2 id="details-title">Good to know</h2>
          {page.details.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <>
      <PageHead trail={[{ name: "Services" }]} title="Car services" summary="Choose what your car needs." />
      <section className="section section-tight" aria-label="Service directory">
        <div className="shell"><ServiceGrid eager /></div>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageHead
        trail={[{ name: "About" }]}
        title="About Asian Automobiles"
        summary={`A car service workshop in ${businessFacts.address.area}, ${businessFacts.address.city}, established in ${businessFacts.establishedYear} according to its business listing.`}
        photo={{ src: "/images/photos/garage-car.jpg", alt: "A white coupé in a dim garage with other cars on lifts behind", position: "70% 50%" }}
      >
        <div className="actions"><Link className="button" href="/services/">See the services</Link></div>
      </PageHead>
      <section className="section" aria-label="Workshop photography">
        <div className="shell pair">
          <Figure photo={{ src: "/images/photos/engine-bay.jpg", alt: "A technician working in an engine bay", caption: "Inspection. Illustrative photograph." }} sizes="(max-width: 699px) 100vw, 620px" />
          <Figure photo={{ src: "/images/photos/service-area.jpg", alt: "A large workshop with vehicles on lifts", caption: "Lifts and bays. Illustrative photograph, not our premises." }} sizes="(max-width: 699px) 100vw, 620px" />
        </div>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <div className="contact-top">
        <div className="shell"><Breadcrumbs trail={[{ name: "Contact" }]} /></div>
        <ServiceContext />
        <Visit level="h1" heading="Contact and location" />
      </div>
    </>
  );
}

function Privacy() {
  const sections: [string, string][] = [
    ["Who we are", `${businessFacts.name}, ${businessFacts.address.full}. For privacy questions, call ${businessFacts.phone.display} or visit the workshop.`],
    ["What we collect", "This website has no forms and asks for no personal details. If you call or visit, we use what you tell us only to handle your enquiry or the work on your car."],
    ["Third-party services", "Google Maps loads only when you press Show map or Directions, and Google’s terms then apply. Our hosting provider keeps short technical logs for security."],
    ["Sharing", "We never sell your information. Vehicle and part details may be shared with a parts supplier to source a part, or disclosed where the law requires it."],
    ["Your rights", "You can ask what information we hold about you, and ask us to correct or erase it."],
    ["Cookies", "This website does not set advertising or tracking cookies."],
    ["Changes", "Last updated: 2 January 2027."],
  ];
  return (
    <>
      <PageHead trail={[{ name: "Privacy Policy" }]} title="Privacy Policy" summary="How your information is handled." />
      <section className="section section-tight">
        <div className="shell narrow">
          {sections.map(([title, text]) => <div key={title} className="prose"><h2>{title}</h2><p>{text}</p></div>)}
        </div>
      </section>
    </>
  );
}

const views: Record<PageKey, () => ReactNode> = {
  about: About,
  services: Services,
  "services/car-service-maintenance": () => <ServicePage id="car-service-maintenance" />,
  "services/mechanical-repairs": () => <ServicePage id="mechanical-repairs" />,
  "services/car-ac-service": () => <ServicePage id="car-ac-service" />,
  "services/wheel-alignment-balancing": () => <ServicePage id="wheel-alignment-balancing" />,
  "services/tyre-care": () => <ServicePage id="tyre-care" />,
  "spare-parts": () => <ServicePage id="spare-parts" />,
  contact: Contact,
  "privacy-policy": Privacy,
};

/** Every page is prerendered; unknown paths are a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(views) as PageKey[]).map((key) => ({ slug: key.split("/") }));
}

function viewKey(slug: string[] = []): PageKey | undefined {
  const key = slug.join("/");
  return Object.hasOwn(views, key) ? (key as PageKey) : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const key = viewKey((await params).slug);
  if (!key) return { robots: { index: false, follow: false } };
  const { title, description } = pageMeta[key];
  return {
    title,
    description,
    alternates: { canonical: "/" + key + "/" },
    openGraph: { title, description, type: "website", locale: "en_IN", siteName: businessFacts.name },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const key = viewKey((await params).slug);
  if (!key) notFound();
  const View = views[key];
  return <main id="main" tabIndex={-1}><View /></main>;
}
