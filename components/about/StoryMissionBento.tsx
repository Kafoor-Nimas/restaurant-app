import Image from "next/image";
import { ABOUT_IMAGES } from "@/data/aboutData";

export default function StoryMissionBento() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Story Block */}
      <article className="lg:col-span-5 bg-surface-muted rounded-xl border border-outline-variant p-8 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-4">
          <span className="font-label text-label-md text-primary uppercase tracking-widest">
            OUR STORY &amp; HISTORY
          </span>
          <h2 className="font-headline text-headline-md text-on-surface text-balance">
            Born Around a Shared Table
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            What began as a small family kitchen hosting Sunday suppers grew into SAVORÉ in 2019.
            Our founders wanted a place where refined culinary technique meets the warmth of a home
            dining room—no pretension, just honest flavors and attentive care.
          </p>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Over the years, our wood-fired oven and pasta bench have become the heart of Mercer
            Street, welcoming regulars for weekday lunches, celebratory dinners, and quiet evenings
            over tiramisu.
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-outline-variant">
          <Image
            src={ABOUT_IMAGES.woodFiredOven.src}
            alt={ABOUT_IMAGES.woodFiredOven.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </article>

      {/* Tall Portrait Photo */}
      <div className="lg:col-span-3 relative min-h-[320px] rounded-xl overflow-hidden border border-outline-variant bg-surface-card shadow-sm">
        <Image
          src={ABOUT_IMAGES.rollingPasta.src}
          alt={ABOUT_IMAGES.rollingPasta.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 25vw"
          className="object-cover"
        />
      </div>

      {/* Mission & Vision Stacked */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <article className="bg-primary text-on-primary rounded-xl p-7 flex flex-col gap-3 flex-1 justify-center">
          <div className="w-10 h-10 rounded bg-accent text-on-accent flex items-center justify-center">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              favorite
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-on-primary">Our Mission</h2>
          <p className="font-body text-body-md text-primary-container text-pretty">
            To craft memorable meals from peak-season ingredients and serve every guest with genuine
            warmth—whether they are dining in our room or sharing SAVORÉ at home.
          </p>
        </article>

        <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline-variant p-7 flex flex-col gap-3 flex-1 justify-center shadow-sm">
          <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              eco
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-on-surface-card">Our Vision</h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            To set a lasting standard for sustainable, community-rooted hospitality where local
            farmers, artisans, and diners thrive together around great food.
          </p>
        </article>
      </div>
    </section>
  );
}