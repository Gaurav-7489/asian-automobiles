/**
 * The six confirmed services. Header, homepage, sitemap and the contact page all read from here.
 * Photographs are illustrative; see docs/ASSET_MANIFEST.md.
 */
export const serviceCatalog = [
  { id: "car-service-maintenance", title: "Car service & maintenance", href: "/services/car-service-maintenance/", image: "/images/showcase/service-maintenance.webp", alt: "A silver car beside service filters and spanners" },
  { id: "mechanical-repairs", title: "Mechanical repairs", href: "/services/mechanical-repairs/", image: "/images/photos/mechanical-repair.jpg", alt: "Hands working with a tool on an engine" },
  { id: "car-ac-service", title: "Car AC services", href: "/services/car-ac-service/", image: "/images/showcase/ac-service.webp", alt: "AC service gauges connected beside a car cabin" },
  { id: "wheel-alignment-balancing", title: "Wheel alignment & balancing", href: "/services/wheel-alignment-balancing/", image: "/images/photos/wheel-alignment.jpg", alt: "Hands using an air tool on an alloy wheel" },
  { id: "tyre-care", title: "Tyre care", href: "/services/tyre-care/", image: "/images/photos/tyre-care.jpg", alt: "Stacked car tyres showing their tread patterns" },
  { id: "spare-parts", title: "Spare parts", href: "/spare-parts/", image: "/images/showcase/parts-detail.webp", alt: "A gearbox and gears laid out on a workbench" },
] as const;

export type Service = (typeof serviceCatalog)[number];

/** Unknown ids (for example from a URL) return undefined. */
export function findService(id?: string | null) {
  return serviceCatalog.find((service) => service.id === id);
}

/** There is no booking system: enquiries go to the contact page, keeping the service context. */
export function contactHref(id?: string) {
  return "/contact/" + (findService(id) ? "?service=" + id : "") + "#visit";
}
