import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PhotoReveal } from "./photo-reveal";

export type StackService = {
  no: string;
  title: string;
  text: string;
  href: string;
  image: string;
  imageAlt: string;
  meta: string;
};

/** Service-appropriate photographs and the original six published destinations. */
export function ServiceDirectory({ services }: { services: StackService[] }) {
  return (
    <ul className="aa-svc-grid">
      {services.map((service) => (
        <li className="aa-svc-card" key={service.no}>
          <Link href={service.href} className="aa-svc-card-content" aria-label={`Explore service: ${service.title}`}>
          <div className="aa-svc-media">
            <PhotoReveal>
              <Image src={service.image} alt={service.imageAlt} fill unoptimized={service.image.startsWith("/images/showcase/")} sizes="(max-width: 620px) calc(100vw - 40px), (max-width: 1000px) 46vw, 400px" quality={75} />
            </PhotoReveal>
          </div>
          <div className="aa-svc-body">
            <span className="aa-svc-no" aria-hidden="true">{service.no}</span>
            <h3>{service.title}</h3>
            <span className="aa-svc-link">
              Explore service <ArrowUpRight size={15} />
            </span>
          </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
