import Image from "next/image";
import { ABOUT_IMAGES, PHILOSOPHY_PILLARS } from "@/data/aboutData";

export default function PhilosophyBento() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-4 relative min-h-[260px] rounded-xl overflow-hidden border border-outline-variant bg-surface-card shadow-sm">
        <Image
          src={ABOUT_IMAGES.heirloomHarvest.src}
          alt={ABOUT_IMAGES.heirloomHarvest.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-5 bg-surface-card rounded-xl border border-outline-variant p-8 flex flex-col justify-center gap-4 shadow-sm">
        <span className="font-label text-label-md text-primary uppercase tracking-widest">
          FOOD PHILOSOPHY
        </span>
        <h2 className="font-headline text-headline-md text-on-surface-card text-balance">
          Fresh Ingredients, Unhurried Craft
        </h2>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          We believe exceptional flavor starts long before a dish reaches the stove. Our chefs
          partner directly with regional growers, organic dairies, and coastal fisheries so every
          menu item reflects the best of the season.
        </p>
        <ul className="flex flex-col gap-2.5 pt-1">
          {PHILOSOPHY_PILLARS.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-primary text-title-lg mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm text-on-surface">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-3 relative min-h-[260px] rounded-xl overflow-hidden border border-outline-variant bg-surface-card shadow-sm">
        <Image
          src={ABOUT_IMAGES.sunlitDiningRoom.src}
          alt={ABOUT_IMAGES.sunlitDiningRoom.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 25vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}