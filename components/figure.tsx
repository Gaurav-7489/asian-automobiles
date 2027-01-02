import Image from "next/image";
import type { Photo } from "@/lib/service-content";

export function Figure({ photo, sizes, className = "" }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <figure className={className}>
      <div className="frame reveal">
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} quality={82} style={{ objectPosition: photo.position }} />
      </div>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}
