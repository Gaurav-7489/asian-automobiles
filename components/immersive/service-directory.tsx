import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type StackService = {
  no: string;
  title: string;
  text: string;
  href: string;

  meta: string;
};

/** Service directory: text-only cards, every published service visible at once. */
export function ServiceDirectory({ services }: { services: StackService[] }) {
  return (
    <ul className="aa-svc-grid">
      {services.map((service) => (
        <li className="aa-svc-card" key={service.no}>
          <div className="aa-svc-body">
            <span className="aa-svc-no" aria-hidden="true">{service.no}</span>
            <span className="aa-svc-meta">{service.meta}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <Link href={service.href} className="aa-svc-link">
              Explore service <ArrowUpRight size={15} />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
