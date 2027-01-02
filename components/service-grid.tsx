import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceCatalog } from "@/lib/service-catalog";

/** Six photographic entries; each whole card is one link. */
export function ServiceGrid({ eager = false }: { eager?: boolean }) {
  return (
    <ul className="service-grid">
      {serviceCatalog.map((service, index) => (
        <li key={service.id}>
          <Link href={service.href} className="service-card">
            <span className="frame">
              <Image src={service.image} alt={service.alt} fill loading={eager && index < 3 ? "eager" : "lazy"} sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 999px) 50vw, 440px" quality={82} />
            </span>
            <span className="service-card-label">{service.title}<ArrowUpRight size={20} aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
