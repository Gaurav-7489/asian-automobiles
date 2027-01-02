"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { mapsEmbedSrc } from "@/lib/business-facts";

/** Click-to-load map: no Google request is made until the visitor asks. */
export function MapReveal() {
  const [open, setOpen] = useState(false);
  return (
    <div className="map">
      {open ? (
        <iframe src={mapsEmbedSrc} title="Map showing Asian Automobiles location" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      ) : (
        <button type="button" className="button button-ghost" onClick={() => setOpen(true)}>
          <MapPin size={16} aria-hidden="true" /> Show map <small>Loads Google Maps</small>
        </button>
      )}
    </div>
  );
}
