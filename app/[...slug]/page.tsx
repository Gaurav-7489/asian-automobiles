import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { businessFacts, landlineTel, mapsEmbedSrc, phoneTel, whatsappEnabled, whatsappLink } from "@/lib/business-facts";
import { pageMeta, type PageKey } from "@/lib/page-meta";
import { serviceCatalog, serviceImage, serviceImageAlt } from "@/lib/service-catalog";
import { MapReveal } from "@/components/map-reveal";
import { Frame } from "@/components/inner/page-frame";
import { FaqSection, SectionHead, type QA } from "@/components/inner/sections";
import { ServicePhotoGrid, type PhotoStory } from "@/components/inner/service-photo-grid";
import { DirectionsButton } from "@/components/ui/action-link";
import { MotionFaq } from "@/components/immersive/inner-page-experiences";
import { ContactEnquiryForm } from "@/components/immersive/contact-enquiry-form";
import { ClimateConsole, PartsFinder, ServiceScanner, TyreTreadLab, WheelGeometryLab } from "@/components/immersive/page-specific-experiences";
import { AboutTimeline } from "@/components/immersive/v13-page-experiences";
import { ServiceDirectory } from "@/components/immersive/service-directory";
import { carServiceHeroImage, carServiceSceneImages, type StoryImage } from "@/lib/service-imagery";

const explain = businessFacts.processConfirmed;
const photo = (file: string, alt: string, position?: string): StoryImage => ({ src: `/images/photos/${file}.jpg`, alt, position });

function PhotoSection({ eyebrow, title, items, dark = false, label = title }: {
  eyebrow: string; title: string; items: PhotoStory[]; dark?: boolean; label?: string;
}) {
  return (
    <section className={`aa-v10-section aa-photo-section ${dark ? "aa-v10-dark" : "aa-v10-paper"}`}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} light={dark} />
        <ServicePhotoGrid items={items} label={label} />
      </div>
    </section>
  );
}

function About() {
  return (
    <Frame theme="about" eyebrow="About us" title="About Asian Automobiles" intro="An independent, multi-brand car service centre on Kattoor Road, Irinjalakuda.">
      <PhotoSection eyebrow="The workshop" title="Care for the car you already drive." items={[
        { title: "Multi-brand car care", text: "Routine servicing, maintenance and repairs for passenger cars of many makes.", image: photo("mechanic-inspection", "A technician inspecting a car") },
        { title: "Inspect. Explain. Repair.", text: explain ? "We inspect the car, explain what needs attention and discuss the work before starting." : "We inspect the car to find the cause of the problem before carrying out repairs.", image: photo("mechanical-repair", "A mechanic working with tools on an engine") },
      ]} />
      <section className="aa-v10-section aa-v10-soft aa-v13-about-section">
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Everyday care, across the car." />
          <AboutTimeline />
        </div>
      </section>
    </Frame>
  );
}

function Services() {
  const services = serviceCatalog.map((service, index) => ({
    no: String(index + 1).padStart(2, "0"), meta: service.meta, title: service.title,
    text: service.description, href: service.href, image: serviceImage(service), imageAlt: serviceImageAlt(service),
  }));
  return (
    <Frame theme="services" eyebrow="Services" title="Our car services" intro="Servicing, repairs, AC, wheels, tyres and spare parts for passenger cars of many makes.">
      <section className="aa-v10-section aa-v10-paper aa-photo-directory" aria-label="Service directory">
        <div className="wrap"><ServiceDirectory services={services} /></div>
      </section>
    </Frame>
  );
}

function CarService() {
  return (
    <Frame theme="service" serviceId="car-service-maintenance" heroImage={carServiceHeroImage} eyebrow="Car service & maintenance" title="Car service and maintenance in Irinjalakuda" intro="Oil, filters and preventive checks, guided by your car’s service schedule.">
      <PhotoSection eyebrow="Service essentials" title="The details that keep your car moving." items={[
        { title: "Engine oil & filters", text: "Engine oil and oil filter replacement; air filter inspection or replacement.", image: carServiceSceneImages.service },
        { title: "Fluids & safety checks", text: "Fluid levels, brakes, tyres, battery and lights.", image: photo("engine-detail", "Close-up of components and belts in a car engine") },
        { title: "Vehicle inspection", text: "Checks for leaks, unusual noises and wear.", image: carServiceSceneImages.inspect },
        { title: "Preventive care", text: "Maintenance to suit your car’s age, condition and schedule.", image: carServiceSceneImages.call },
      ]} />
      <PhotoSection dark eyebrow="From arrival to handover" title="A service, in four scenes." label="Service process" items={[
        { title: "Bring your car in", image: carServiceSceneImages.visit },
        { title: explain ? "Inspect & explain" : "Inspection", image: carServiceSceneImages.inspect },
        { title: "Carry out the service", image: carServiceSceneImages.service },
        { title: "Ready for handover", image: carServiceSceneImages.handover },
      ]} />
      <FaqSection title="Service essentials, explained" items={[
        ["How often should my car be serviced?", "Follow the interval in your owner’s manual, based on kilometres or months, whichever comes first. Heavy traffic, short trips and dusty roads can mean more frequent checks."],
        ["What if my car is still under warranty?", "Warranty terms differ between manufacturers. Check your warranty booklet or ask your dealer whether servicing elsewhere affects your cover."],
      ]} />
    </Frame>
  );
}

function Mechanical() {
  return (
    <Frame theme="mechanical" serviceId="mechanical-repairs" eyebrow="Mechanical repairs" title="Mechanical repairs for your car" intro="Diagnosis and repairs for brakes, clutch, suspension, steering and engine problems.">
      <PhotoSection eyebrow="Repair work" title="Find the cause. Address the problem." items={[
        { title: "Brakes", text: "Pads, discs and related components when braking performance or noise changes.", image: photo("wheel-alignment", "A technician working at a car wheel") },
        { title: "Clutch", text: "Slipping, judder, heavy operation and clutch-related repairs.", image: photo("mechanical-repair", "A mechanic using tools on vehicle components") },
        { title: "Suspension & steering", text: "Shock absorbers, springs, bushes and links; steering play, heaviness or vibration.", image: photo("mechanic-inspection", "A technician examining a vehicle") },
        { title: "Engine troubleshooting", text: "Warning lights, rough running, overheating and loss of power.", image: photo("engine-detail", "Belts and components in a car engine") },
      ]} />
      <section className="aa-v10-section aa-v10-soft aa-v11-service-intake">
        <div className="wrap">
          <SectionHead eyebrow="Explore the symptoms" title="What have you noticed?" copy="A guide to what to look for; a diagnosis needs an inspection." />
          <ServiceScanner />
          <p className="aa-photo-safety" role="note">If your brakes or steering feel unsafe, or a red warning light is on, avoid driving the car and seek advice first.</p>
        </div>
      </section>
      <FaqSection title="Repair questions" items={[
        ["Can a noise identify the fault?", "A noise or vibration can have several causes. The car needs to be inspected and, where needed, test-driven to reproduce the problem."],
        ["What happens before repairs begin?", explain ? "We explain what the inspection finds and discuss the recommended work with you before starting." : "We inspect the car to establish the cause and the repair needed."],
      ]} />
    </Frame>
  );
}

function AC() {
  return (
    <Frame theme="ac" serviceId="car-ac-service" eyebrow="Car AC services" title="Car AC service and repair" intro="Cooling checks, fault diagnosis and repairs to help your car’s AC work as it should.">
      <PhotoSection eyebrow="AC care" title="Check the system. Restore the cooling." items={[
        { title: "Performance & leak checks", text: "Check cooling performance and look for signs of leaks before a recharge.", image: photo("engine-bay", "A technician inspecting components under a car bonnet") },
        { title: "Recharge & repairs", text: "Gas recharge where required, compressor-related repairs and AC system maintenance.", image: photo("engine-detail", "A close-up of components in an engine bay") },
      ]} />
      <section className="aa-v10-section aa-v10-soft aa-v11-ac-console-section">
        <div className="wrap">
          <SectionHead eyebrow="Explore the symptoms" title="How does the AC feel?" copy="Illustrative controls to explore common cooling symptoms." />
          <ClimateConsole />
        </div>
      </section>
      <FaqSection title="Car AC questions" items={[
        ["Does car AC need regular gas refilling?", "AC is a sealed system, so it shouldn’t need frequent top-ups. If cooling drops again soon after a recharge, there may be a leak to find."],
        ["Why does the AC smell?", "Moisture can allow mould and bacteria to grow. A dirty cabin filter can also contribute."],
        ["Can the compressor be repaired?", "We handle compressor-related repairs. The right fix depends on what has failed, which is confirmed after inspection."],
      ]} />
    </Frame>
  );
}

function Wheel() {
  return (
    <Frame theme="wheel" serviceId="wheel-alignment-balancing" eyebrow="Wheel alignment & balancing" title="Wheel alignment and balancing" intro="Checks for straight tracking, smooth steering and even tyre wear.">
      <PhotoSection eyebrow="Two different checks" title="Direction. Rotation. Balance." items={[
        { title: "Wheel alignment", text: "Corrects the wheel angles. Pulling, off-centre steering or uneven tyre wear can indicate a problem.", image: photo("wheel-alignment", "A technician checking a car wheel") },
        { title: "Wheel balancing", text: "Distributes weight evenly around the wheel and tyre. Vibration at speed can be a sign to check it.", image: photo("tyre-care", "Tyres arranged for inspection") },
      ]} />
      <section className="aa-v10-section aa-v10-soft aa-v11-wheel-lab-section">
        <div className="wrap">
          <SectionHead eyebrow="Explore wheel geometry" title="Small angles. A different drive." />
          <WheelGeometryLab />
        </div>
      </section>
      <FaqSection title="Wheel care questions" items={[
        ["Should alignment be checked with new tyres?", "It is a good idea. New tyres are usually balanced when fitted, and checking alignment helps protect them from uneven wear."],
        ["Can an impact affect alignment?", "A pothole or kerb impact can affect wheel angles. Suspension and steering work can also make a check worthwhile."],
      ]} />
    </Frame>
  );
}

function Tyres() {
  return (
    <Frame theme="tyre" serviceId="tyre-care" eyebrow="Tyre care" title="Tyre care for safer driving" intro="Tyre inspections, pressure checks and wear assessment for everyday driving and monsoon journeys.">
      <PhotoSection eyebrow="Tyre checks" title="Read the tread. Check the condition." items={[
        { title: "Tread & sidewalls", text: "Tread level with wear indicators needs attention. Cuts, cracks or bulges should be checked promptly.", image: photo("tyre-care", "Car tyres with visible tread patterns") },
        { title: "Pressure & wear", text: "Use the pressure on your car’s door sticker. Uneven wear can point to pressure, alignment or suspension issues.", image: photo("wheel-alignment", "A technician inspecting a wheel and tyre") },
      ]} />
      <section className="aa-v10-section aa-v10-paper aa-v11-tyre-lab-section">
        <div className="wrap">
          <SectionHead eyebrow="Explore tyre wear" title="What the pattern can tell you." />
          <TyreTreadLab />
        </div>
      </section>
      <FaqSection title="Tyre questions" items={[
        ["When should I check tyre pressure?", "At least once a month and before long trips, when the tyres are cold. Check all four tyres and the spare before the monsoon."],
        ["When do tyres need replacing?", "When tread is level with the wear indicators, or there are cuts, bulges or cracks. Have damage checked promptly."],
        ["Must all four tyres be replaced together?", "Not always. At least replace them in pairs on the same axle so grip stays even."],
      ]} />
    </Frame>
  );
}

function Parts() {
  return (
    <Frame theme="parts" serviceId="spare-parts" eyebrow="Spare parts" title="Spare parts for your car" intro="Genuine (OEM) and aftermarket options, matched to your model, year and variant.">
      <PhotoSection eyebrow="The right fit" title="Parts matched to the car." items={[
        { title: "Genuine & aftermarket", text: "Options vary by part and model. Availability and fitment need to be confirmed; every part is not held in stock.", image: photo("spare-parts", "Automotive parts organised on shelves") },
        { title: "Match the details", text: "Make, model, year and variant help identify the part. A part number or a photo of the old component makes matching more accurate.", image: photo("engine-detail", "A close-up showing individual engine components") },
      ]} />
      <section className="aa-v10-section aa-v10-soft aa-v11-parts-finder-section">
        <div className="wrap">
          <SectionHead eyebrow="Explore the categories" title="From filters to suspension." />
          <PartsFinder />
        </div>
      </section>
      <FaqSection title="Parts questions" items={[
        ["What is the difference between OEM and aftermarket?", "Genuine (OEM) parts are made to the original specification. Aftermarket quality and price vary by brand and part."],
        ["Can parts for older cars be sourced?", "We can try. Older or less common models may take longer or have limited options."],
        ["Can the workshop fit the part?", "Fitting can be discussed if the part is for a job our workshop handles."],
      ]} />
    </Frame>
  );
}

function Contact() {
  return (
    <Frame theme="contact" eyebrow="Contact" title="Contact and location" intro="Visit our workshop on Kattoor Road, Irinjalakuda, or reach us by phone and email.">
      <section id="enquiry" className="aa-v10-section aa-v10-paper">
        <div className="wrap">
          <SectionHead eyebrow="Get in touch" title="Contact the workshop." />
          <div className="aa-v10-contact-actions">
            <a href={phoneTel}><Phone size={21} /><span>Call</span><b>{businessFacts.phones.primaryDisplay}</b><ArrowUpRight size={18} /></a>
            <a href={landlineTel}><Phone size={21} /><span>Landline</span><b>{businessFacts.phones.landlineDisplay}</b><ArrowUpRight size={18} /></a>
            {whatsappEnabled ? (
              <a href={whatsappLink("Hello Asian Automobiles, ")!} target="_blank" rel="noopener noreferrer"><MessageCircle size={21} /><span>WhatsApp</span><b>{businessFacts.phones.whatsappDisplay}</b><ArrowUpRight size={18} /></a>
            ) : (
              <a href={"mailto:" + businessFacts.email + "?subject=" + encodeURIComponent("Enquiry from website")}><MessageCircle size={21} /><span>Email · non-urgent</span><b>{businessFacts.email}</b><ArrowUpRight size={18} /></a>
            )}
          </div>
          {whatsappEnabled && <ContactEnquiryForm />}
        </div>
      </section>
      <section className="aa-v10-section aa-v10-soft">
        <div className="wrap aa-v10-location-grid">
          <MapReveal src={mapsEmbedSrc}>
            <div className="aa-v10-map-pin"><MapPin size={20} /><b>Asian Automobiles</b></div>
            <span className="aa-v10-map-road">Kattoor Road</span>
          </MapReveal>
          <div className="aa-v10-address-card">
            <span className="eyebrow">Our address</span>
            <h2>V/526, Kattoor Road, Irinjalakuda.</h2>
            <address style={{ fontStyle: "normal" }}><p>Asian Automobiles, {businessFacts.address.full}.</p></address>
            <div className="aa-v10-address-lines">
              <div><MapPin size={16} /><span><small>Landmark</small><b>{businessFacts.address.landmark}</b></span></div>
              <div><Clock3 size={16} /><span><small>Working hours</small><b>{businessFacts.hours}{businessFacts.sundayClosed ? " · Sunday closed" : ""} · Please call ahead on public holidays</b></span></div>
            </div>
            <p className="aa-v10-reference-note">Serving Irinjalakuda and nearby {businessFacts.serviceArea.join(", ")}.</p>
            <DirectionsButton />
          </div>
        </div>
      </section>
    </Frame>
  );
}

/* ------------------------------------------------------------------ Privacy */

function Privacy() {
  const sections: QA[] = [
    ["Who we are", `Asian Automobiles, ${businessFacts.address.full}. For any privacy question, email ${businessFacts.email} or call ${businessFacts.phones.primaryDisplay}.`],
    ["What information we collect", "Only what you choose to share when you contact us: your name and phone number, optional email, your car’s make, model, year and variant, the part or service you’re asking about, your message, and any photo you send. We do not ask for payment details or identity documents on this website."],
    ["How we use it", "Only to respond to your enquiry and arrange the service or part you asked about. No marketing messages unless you separately agree."],
    ["Consent", "Enquiries are sent only with your consent. You can withdraw consent at any time by contacting us."],
    ["WhatsApp and third-party services", "If you contact us on WhatsApp, WhatsApp’s own terms apply. Google Maps opens only when you choose directions. Our hosting provider keeps short technical logs for security."],
    ["How long we keep it", "Only as long as needed to respond to you and handle any follow-up work. Part photos are deleted once the enquiry is closed."],
    ["Who we share it with", "We never sell your information. We share it only with providers needed to run this website, with a parts supplier (vehicle and part details only) where needed to source a part, or where the law requires it."],
    ["Your rights", "You can ask for a summary of your information, ask us to correct or erase it, withdraw consent or raise a grievance by contacting us using the details above."],
    ["Children and cookies", "This website is intended for adults. It does not set advertising or tracking cookies."],
    ["Changes", "If we change this policy, we will update the date on this page. Last updated: 7 November 2026."],
  ];
  return (
    <Frame theme="privacy" eyebrow="Legal" title="Privacy Policy" intro="How Asian Automobiles collects, uses and protects the information you share through this website.">
      <section className="aa-v10-section aa-v10-paper">
        <div className="wrap">
          <MotionFaq items={sections.map(([question, answer]) => ({ question, answer }))} />
        </div>
      </section>
    </Frame>
  );
}

/* ------------------------------------------------------------------ Routing & metadata */

const views: Record<PageKey, () => ReactNode> = {
  about: About,
  services: Services,
  "services/car-service-maintenance": CarService,
  "services/mechanical-repairs": Mechanical,
  "services/car-ac-service": AC,
  "services/wheel-alignment-balancing": Wheel,
  "services/tyre-care": Tyres,
  "spare-parts": Parts,
  contact: Contact,
  "privacy-policy": Privacy,
};

/**
 * Every page is prerendered at build time and served from the CDN. Unknown paths are a
 * real 404 instead of an on-demand render; retired URLs are redirected in next.config.ts.
 */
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
    openGraph: { title, description, type: "website", locale: "en_IN", siteName: "Asian Automobiles" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const key = viewKey((await params).slug);
  if (!key) notFound();
  const View = views[key];
  return <View />;
}
