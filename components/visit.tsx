import { Navigation, Phone } from "lucide-react";
import { businessFacts, directionsHref, phoneTel, whatsappLink } from "@/lib/business-facts";
import { MapReveal } from "@/components/map-reveal";

/** The one place full contact details are shown (home and contact pages). */
export function Visit({ heading = "Find us in Anna Nagar West", level: Heading = "h2" }: { heading?: string; level?: "h1" | "h2" }) {
  const { address } = businessFacts;
  const whatsapp = whatsappLink("Hello Asian Automobiles, ");
  return (
    <section id="visit" className="section visit" aria-labelledby="visit-title">
      <div className="shell visit-grid">
        <div>
          <Heading id="visit-title">{heading}</Heading>
          <address>
            {address.street}<br />
            {address.landmark}, {address.area}<br />
            {address.city}, {address.region} {address.postalCode}
          </address>
          <dl>
            <div><dt>Hours</dt><dd>{businessFacts.hours}</dd></div>
            <div><dt>Phone</dt><dd>{businessFacts.phone.display} <small>as listed on Justdial</small></dd></div>
            <div><dt>Payment</dt><dd>{businessFacts.payment}</dd></div>
          </dl>
          <div className="actions">
            <a className="button" href={phoneTel}><Phone size={16} aria-hidden="true" /> Call</a>
            <a className="button button-ghost" href={directionsHref} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true" /> Directions</a>
            {whatsapp && <a className="button button-ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          </div>
        </div>
        <MapReveal />
      </div>
    </section>
  );
}
