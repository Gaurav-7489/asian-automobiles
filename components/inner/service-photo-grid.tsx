import Image from "next/image";
import { PhotoReveal } from "@/components/immersive/photo-reveal";
import type { StoryImage } from "@/lib/service-imagery";

export type PhotoStory = {
  title: string;
  text?: string;
  image: StoryImage;
};

/** Photos keep their entire frame; captions always occupy their own space below. */
export function ServicePhotoGrid({ items, label }: { items: PhotoStory[]; label: string }) {
  return (
    <div className="aa-photo-grid" role="group" aria-label={label}>
      {items.map((item, index) => (
        <figure className="aa-photo-card" key={item.title}>
          <div className="aa-photo-card-media">
            <PhotoReveal>
              <Image src={item.image.src} alt={item.image.alt} fill unoptimized={item.image.unoptimized} loading={item.image.loading ?? "lazy"} sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1100px) 46vw, 640px" quality={80} style={{ objectPosition: item.image.position }} />
            </PhotoReveal>
          </div>
          <figcaption>
            <span className="aa-photo-card-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
