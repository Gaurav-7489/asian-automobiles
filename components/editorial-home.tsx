import { Hero } from "@/components/home/hero";
import { VehicleStage } from "@/components/home/vehicle-stage";
import { Film } from "@/components/home/film";
import { Figure } from "@/components/figure";
import { ServiceGrid } from "@/components/service-grid";
import { Visit } from "@/components/visit";

const chapters = [
  { className: "chapter-wide", photo: { src: "/images/photos/hero-workshop.jpg", alt: "Cars with lit tail lamps inside a workshop bay", caption: "The service bay" } },
  { className: "chapter-tall", photo: { src: "/images/showcase/finish-detail.webp", alt: "A hand wiping a rear lamp with a cloth", caption: "Finish detail" } },
  { className: "chapter-half", photo: { src: "/images/showcase/engine-detail.webp", alt: "Intake manifold and hoses in an engine bay", caption: "Engine components" } },
  { className: "chapter-half", photo: { src: "/images/photos/wheel-alignment.jpg", alt: "Hands using an air tool on an alloy wheel", caption: "Wheel work" } },
];

export function EditorialHome() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <section id="services" className="section" aria-labelledby="services-title">
        <div className="shell">
          <h2 id="services-title">What does your car need?</h2>
          <ServiceGrid />
        </div>
      </section>
      <VehicleStage />
      <section className="section" aria-labelledby="work-title">
        <div className="shell">
          <h2 id="work-title">Hands, parts, detail.</h2>
          <div className="chapters">
            {chapters.map((chapter) => (
              <Figure key={chapter.photo.src} className={chapter.className} photo={chapter.photo}
                sizes={chapter.className === "chapter-wide" ? "(max-width: 699px) 100vw, 840px" : "(max-width: 699px) 100vw, 630px"} />
            ))}
          </div>
          <Film />
        </div>
      </section>
      <Visit />
    </main>
  );
}
