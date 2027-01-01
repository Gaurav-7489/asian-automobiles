"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Phone, Wrench } from "lucide-react";
import { useId, useState } from "react";
import { bookingHref, findService, serviceCatalog } from "@/lib/service-catalog";
import { businessFacts, phoneTel } from "@/lib/business-facts";

/** A public service navigator. It uses the real catalogue and existing enquiry flow. */
export function ServiceDesk() {
  const [selectedId, setSelectedId] = useState<string>(serviceCatalog[0].id);
  const selected = findService(selectedId) ?? serviceCatalog[0];
  const id = useId();
  const panelId = `${id}-service-panel`;

  return (
    <section className="aa-service-desk" aria-label="Interactive service desk">
      <div className="aa-service-desk-toolbar">
        <div><Wrench size={16} /><span>Your service desk</span></div>
        <span>{String(serviceCatalog.length).padStart(2, "0")} services · one workshop</span>
      </div>
      <div className="aa-service-desk-grid">
        <div className="aa-service-options" role="group" aria-label="Choose a service">
          {serviceCatalog.map((service, index) => (
            <button type="button" key={service.id} aria-pressed={selected.id === service.id} aria-controls={panelId} onClick={() => setSelectedId(service.id)}>
              <span>{String(index + 1).padStart(2, "0")}</span><span>{service.title}</span><ArrowUpRight size={16} />
            </button>
          ))}
        </div>
        <div className="aa-service-select-mobile">
          <label htmlFor={`${id}-select`}>Choose a service</label>
          <div><select id={`${id}-select`} value={selected.id} onChange={(event) => {
            if (findService(event.target.value)) setSelectedId(event.target.value);
          }}>{serviceCatalog.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>
        </div>
        <div className="aa-service-readout" id={panelId} role="region" aria-label="Selected service" aria-live="polite" aria-atomic="true">
          <span className="aa-service-readout-meta">{selected.meta}</span>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <div className="aa-service-readout-actions">
            <Link href={bookingHref(selected.id)} className="aa-service-enquiry">Start enquiry <ArrowUpRight size={17} /></Link>
            <Link href={selected.href} className="aa-service-detail">Explore service <ArrowUpRight size={15} /></Link>
          </div>
          <a className="aa-service-help" href={phoneTel}><Phone size={14} /><span>Prefer to talk? {businessFacts.phones.primaryDisplay}</span></a>
        </div>
      </div>
    </section>
  );
}
