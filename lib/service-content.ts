/** Page copy and photography for each service. Photographs are illustrative, not customer work. */
export type Photo = { src: string; alt: string; caption?: string; position?: string };

export type ServiceContent = {
  heading: string;
  summary: string;
  hero: Photo;
  included: string[];
  support: Photo[];
  details: [question: string, answer: string][];
};

export const serviceContent: Record<string, ServiceContent> = {
  "car-service-maintenance": {
    heading: "Car service & maintenance",
    summary: "Oil, filters and preventive checks, guided by your car’s service schedule.",
    hero: { src: "/images/photos/oil-service.jpg", alt: "Engine oil being poured into an engine" },
    included: ["Engine oil and oil filter replacement", "Air filter inspection or replacement", "Fluid levels and battery", "Brakes, tyres and lights", "Checks for leaks, noises and wear"],
    support: [
      { src: "/images/showcase/service-maintenance.webp", alt: "Oil filters, spanners and a checklist beside a car", caption: "Filters and tools", position: "70% 70%" },
      { src: "/images/photos/engine-bay.jpg", alt: "A technician leaning into an open engine bay", caption: "Under-bonnet inspection", position: "40% 50%" },
    ],
    details: [
      ["How often should my car be serviced?", "Follow the interval in your owner’s manual, by kilometres or months, whichever comes first. Heavy traffic, short trips and dust can mean more frequent checks."],
      ["What if my car is under warranty?", "Terms differ between manufacturers. Check your warranty booklet or ask your dealer whether servicing elsewhere affects your cover."],
    ],
  },
  "mechanical-repairs": {
    heading: "Mechanical repairs",
    summary: "Diagnosis and repair for brakes, clutch, suspension, steering and engine faults.",
    hero: { src: "/images/photos/mechanical-repair.jpg", alt: "A mechanic’s hands working with a tool on an engine" },
    included: ["Brake pads, discs and related parts", "Clutch slip, judder or heavy pedal", "Shock absorbers, springs, bushes and links", "Steering play, heaviness or vibration", "Warning lights, rough running and overheating"],
    support: [
      { src: "/images/photos/engine-detail.jpg", alt: "Engine drive belt running across pulleys", caption: "Belt and pulleys" },
      { src: "/images/photos/mechanic-inspection.jpg", alt: "A technician looking closely into a vehicle", caption: "Fault finding", position: "30% 60%" },
    ],
    details: [
      ["Can a noise identify the fault?", "One noise can have several causes. The car needs to be inspected and, where needed, test-driven to reproduce the problem."],
      ["Is it safe to drive in?", "If the brakes or steering feel unsafe, or a red warning light is on, don’t drive the car. Call first."],
    ],
  },
  "car-ac-service": {
    heading: "Car AC services",
    summary: "Cooling checks, fault finding and gas recharge for your car’s air conditioning.",
    hero: { src: "/images/showcase/ac-service.webp", alt: "An AC service station with gauges connected to a silver car" },
    included: ["Cooling performance check", "Leak inspection before recharge", "Gas recharge where required", "Compressor-related repairs", "AC system maintenance"],
    support: [
      { src: "/images/showcase/ac-gauges.webp", alt: "High and low pressure gauges on an AC service unit", caption: "Pressure gauges" },
      { src: "/images/showcase/ac-cabin.webp", alt: "A car dashboard and steering wheel seen through the window", caption: "Cabin controls" },
    ],
    details: [
      ["Does the gas need regular refilling?", "AC is a sealed system, so it shouldn’t need frequent top-ups. If cooling drops again soon after a recharge, there may be a leak to find."],
      ["Why does the AC smell?", "Moisture can let mould and bacteria grow. A dirty cabin filter can add to it."],
    ],
  },
  "wheel-alignment-balancing": {
    heading: "Wheel alignment & balancing",
    summary: "For cars that pull to one side, shake at speed or wear tyres unevenly.",
    hero: { src: "/images/photos/wheel-alignment.jpg", alt: "Hands using an air tool on an alloy wheel" },
    included: ["Wheel angle (alignment) correction", "Off-centre steering wheel", "Wheel and tyre balancing", "Vibration at speed", "Uneven tyre wear check"],
    support: [
      { src: "/images/showcase/car-workshop.webp", alt: "Front alloy wheel of a silver sedan in a workshop", caption: "Wheel and tyre", position: "18% 60%" },
      { src: "/images/photos/tyre-care.jpg", alt: "Close view of tyre tread patterns", caption: "Tread wear", position: "45% 50%" },
    ],
    details: [
      ["Alignment or balancing?", "Alignment sets the angles of the wheels. Balancing spreads weight evenly around each wheel and tyre."],
      ["When should I get it checked?", "With new tyres, after a hard pothole or kerb impact, and after suspension or steering work."],
    ],
  },
  "tyre-care": {
    heading: "Tyre care",
    summary: "Tread, pressure and wear checks for everyday driving and monsoon roads.",
    hero: { src: "/images/photos/tyre-care.jpg", alt: "Stacked car tyres showing their tread patterns" },
    included: ["Tread depth against wear indicators", "Sidewall cuts, cracks and bulges", "Tyre pressure, including the spare", "Wear pattern assessment", "Advice on replacement"],
    support: [
      { src: "/images/photos/wheel-alignment.jpg", alt: "A wheel being removed with an air tool", caption: "Wheel off for inspection", position: "40% 60%" },
      { src: "/images/showcase/car-workshop.webp", alt: "Alloy wheel and low-profile tyre on a silver sedan", caption: "Tyre and rim", position: "18% 60%" },
    ],
    details: [
      ["When should I check pressure?", "Monthly and before long trips, with the tyres cold. Use the pressure on your car’s door sticker."],
      ["Must all four be replaced together?", "Not always. Replace at least in pairs on the same axle so grip stays even."],
    ],
  },
  "spare-parts": {
    heading: "Spare parts",
    summary: "Genuine (OEM) and aftermarket options, matched to your model, year and variant.",
    hero: { src: "/images/showcase/parts-detail.webp", alt: "A gearbox, gears and tools laid out on a workbench" },
    included: ["Share make, model, year and variant", "A part number or photo of the old part helps", "Genuine (OEM) and aftermarket options", "Availability and fitment confirmed first", "Not every part is held in stock"],
    support: [
      { src: "/images/photos/spare-parts.jpg", alt: "Racks of hand tools and workshop supplies", caption: "Workshop racks" },
      { src: "/images/showcase/engine-detail.webp", alt: "Engine bay with intake manifold, hoses and connectors", caption: "Match the exact part" },
    ],
    details: [
      ["OEM or aftermarket?", "Genuine parts are made to the original specification. Aftermarket quality and price vary by brand and part."],
      ["Parts for older cars?", "We can try. Older or less common models may take longer or have limited options."],
      ["Can the workshop fit it?", "Ask when you call. Fitting can be discussed if the job is one the workshop handles."],
    ],
  },
};
