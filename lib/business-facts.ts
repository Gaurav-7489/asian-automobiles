/**
 * Public business facts for Asian Automobiles, Chennai.
 *
 * Source: the Justdial listing supplied by the owner, observed 2 January 2027:
 * https://www.justdial.com/Chennai/Asian-Automobiles-Opposite-Hotel-Sangam-Anna-Nagar-West-Extension/044PXX44-XX44-110927112642-X7R1_BZDET
 * The six published services come from the owner, not from the listing's categories.
 */

export const businessFacts = {
  name: "Asian Automobiles",
  description: "Car servicing, mechanical repairs, AC service, wheel alignment, tyre care and spare parts in Anna Nagar West Extension, Chennai.",
  address: {
    street: "Shop No. 6/16, Round Building, Collector Nagar",
    landmark: "Opposite Hotel Sangam",
    area: "Anna Nagar West Extension",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600101",
    country: "India",
    full: "Shop No. 6/16, Round Building, Collector Nagar, opposite Hotel Sangam, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India",
  },
  establishedYear: 2009,
  phone: {
    /** Directory-displayed number (Justdial "Show Number"), not independently verified as owner-direct. */
    display: "079471 28107",
    href: "07947128107",
  },
  /** Not verified for this location. Actions stay hidden while these are empty. */
  whatsapp: "",
  email: "",
  hours: "Monday – Sunday, 9:00 AM – 9:00 PM",
  hoursShort: "Open daily, 9 AM – 9 PM",
  payment: "Cash and UPI",
} as const;

export const phoneTel = "tel:" + businessFacts.phone.href;

export const whatsappEnabled = /^\d{8,15}$/.test(businessFacts.whatsapp);

/** The single place a wa.me URL is built. Returns null until a number is confirmed. */
export function whatsappLink(message: string): string | null {
  return whatsappEnabled ? "https://wa.me/" + businessFacts.whatsapp + "?text=" + encodeURIComponent(message) : null;
}

const mapsQuery = businessFacts.name + ", " + businessFacts.address.full;

export const directionsHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery);

/** Keyless embed, loaded only after the visitor presses "Show map". */
export const mapsEmbedSrc = "https://www.google.com/maps?q=" + encodeURIComponent(mapsQuery) + "&output=embed";
