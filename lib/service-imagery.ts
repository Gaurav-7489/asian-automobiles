/** Illustrative project photographs; these are not records of customer jobs. */
export type StoryImage = {
  src: string;
  alt: string;
  position?: string;
  unoptimized?: boolean;
  loading?: "eager" | "lazy";
};

export const carServiceHeroImage: StoryImage = {
  src: "/images/photos/car-profile.jpg",
  alt: "A silver-blue sedan photographed from the front three-quarter angle",
  position: "center 58%",
};

export const carServiceSceneImages = {
  call: {
    src: "/images/photos/mechanic-inspection.jpg",
    alt: "A workshop technician examining a vehicle",
  },
  visit: {
    src: "/images/photos/hero-workshop.jpg",
    alt: "A car inside a workshop service bay",
    position: "right center",
    // This JPEG is already only 127 KB. Load it before the visitor reaches the
    // process section, without waiting for an on-demand image conversion.
    unoptimized: true,
    loading: "eager",
  },
  inspect: {
    src: "/images/photos/engine-bay.jpg",
    alt: "A technician inspecting the components in a car engine bay",
  },
  service: {
    src: "/images/photos/oil-service.jpg",
    alt: "Engine oil being poured into a car during routine servicing",
  },
  handover: carServiceHeroImage,
} satisfies Record<string, StoryImage>;
