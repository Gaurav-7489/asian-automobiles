/** Inner pages: URL key → title and description. Read by the catch-all route and the sitemap. */
export const pageMeta = {
  about: {
    title: "About Asian Automobiles – Car Workshop in Anna Nagar West, Chennai",
    description: "Asian Automobiles is a car service workshop in Anna Nagar West Extension, Chennai, listed since 2009.",
  },
  services: {
    title: "Car Services in Anna Nagar West, Chennai – Asian Automobiles",
    description: "Car servicing, mechanical repairs, AC service, wheel alignment and balancing, tyre care and spare parts.",
  },
  "services/car-service-maintenance": {
    title: "Car Service and Maintenance in Anna Nagar West, Chennai – Asian Automobiles",
    description: "Oil and filter changes, fluid checks and vehicle inspections. Open daily 9 AM – 9 PM.",
  },
  "services/mechanical-repairs": {
    title: "Car Mechanical Repairs in Chennai – Brakes, Clutch, Suspension – Asian Automobiles",
    description: "Diagnosis and repair of brake, clutch, suspension, steering and engine faults in Anna Nagar West, Chennai.",
  },
  "services/car-ac-service": {
    title: "Car AC Service in Anna Nagar West, Chennai – Asian Automobiles",
    description: "Car AC cooling checks, leak inspection, gas recharge and compressor-related repairs.",
  },
  "services/wheel-alignment-balancing": {
    title: "Wheel Alignment and Balancing in Chennai – Asian Automobiles",
    description: "Wheel alignment, balancing and tyre wear checks for cars that pull or vibrate.",
  },
  "services/tyre-care": {
    title: "Car Tyre Care in Anna Nagar West, Chennai – Asian Automobiles",
    description: "Tyre tread, pressure and wear checks in Anna Nagar West Extension, Chennai.",
  },
  "spare-parts": {
    title: "Car Spare Parts in Anna Nagar West, Chennai – Asian Automobiles",
    description: "Genuine (OEM) and aftermarket car parts matched to your make, model, year and variant.",
  },
  contact: {
    title: "Contact Asian Automobiles – Anna Nagar West Extension, Chennai",
    description: "Shop No. 6/16, Round Building, Collector Nagar, opposite Hotel Sangam. Open daily 9 AM – 9 PM.",
  },
  "privacy-policy": {
    title: "Privacy Policy – Asian Automobiles",
    description: "How Asian Automobiles handles the information you share when you contact the workshop.",
  },
} as const;

export type PageKey = keyof typeof pageMeta;
