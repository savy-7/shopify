import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import InstagramGlyph from "@/components/ui/InstagramGlyph";
import { INSTAGRAM, INSTAGRAM_PHOTOS } from "@/lib/brand/content";

export default function InstagramStrip() {
  return (
    <section className="mx-auto max-w-[110rem] px-5 pt-20 sm:px-8 lg:pt-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/10 pb-6">
        <h2 className="text-[1.8rem] leading-[1] font-semibold tracking-[-0.012em] sm:text-4xl">
          Follow along
        </h2>
        <a
          href={INSTAGRAM.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-ink/70 transition-colors hover:text-ink"
        >
          <InstagramGlyph />
          {INSTAGRAM.handle} on Instagram
        </a>
      </Reveal>

      {INSTAGRAM_PHOTOS.length > 0 && (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {INSTAGRAM_PHOTOS.map((photo) => (
            <li key={photo.src}>
              <a
                href={INSTAGRAM.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-square overflow-hidden rounded-[1.5rem] bg-stone"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover"
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
