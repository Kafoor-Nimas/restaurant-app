import Image from "next/image";
import { ABOUT_IMAGES } from "@/data/aboutData";

export default function AboutHeroBento() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 relative min-h-[280px] rounded-xl overflow-hidden border border-outline-variant bg-surface-card shadow-sm">
        <Image
          src={ABOUT_IMAGES.heroPass.src}
          alt={ABOUT_IMAGES.heroPass.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-5 bg-surface-card rounded-xl border border-outline-variant p-8 lg:p-10 flex flex-col justify-center items-start gap-4 shadow-sm">
        <span className="font-label text-label-md text-primary uppercase tracking-widest bg-surface-muted px-3.5 py-1.5 rounded-full">
          ABOUT SAVORÉ
        </span>
        <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface-card text-balance">
          Our Story, Our Passion
        </h1>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          Good Food. Great Moments. SAVORÉ is a neighborhood dining room and kitchen dedicated to
          seasonal ingredients, unhurried hospitality, and dishes crafted from scratch every
          morning.
        </p>
      </div>
    </section>
  );
}