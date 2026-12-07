import Image from "next/image";
import { SERVICE_CHAPTERS } from "@/data/servicesData";

export default function ServiceChapters() {
  return (
    <section className="bg-surface py-16 lg:py-24 border-b border-outline-variant">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-16 lg:gap-24">
        {SERVICE_CHAPTERS.map((chapter) => {
          const isImageRight = chapter.imagePosition === "right";

          return (
            <article
              key={chapter.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Photo Column */}
              <div
                className={`lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-outline-variant bg-surface-card ${
                  isImageRight ? "order-1 lg:order-2" : ""
                }`}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              {/* Editorial Copy Column */}
              <div
                className={`lg:col-span-5 flex flex-col items-start gap-5 ${
                  isImageRight ? "order-2 lg:order-1" : ""
                }`}
              >
                <div className="w-12 h-12 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-headline-sm"
                    aria-hidden="true"
                  >
                    {chapter.icon}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  {chapter.title}
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                  {chapter.description}
                </p>
                <p className="font-label text-label-md text-primary pt-4 border-t border-outline-variant w-full">
                  {chapter.meta}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
