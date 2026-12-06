import Link from "next/link";
import Image from "next/image";

export default function AboutPreview() {
  return (
    <section id="about-preview" className="bg-surface-muted py-16 lg:py-24">
      <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-md border border-outline-variant bg-surface-card">
          <Image
            src={"/about-preview2.jfif"}
            alt="SAVORÉ warm dining room with oak tables and forest green seating"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <span className="font-label text-label-md text-primary uppercase tracking-widest">
            OUR STORY
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            A Passion for Good Food
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            Founded on the simple belief that a memorable meal brings people
            closer together, SAVORÉ pairs seasonal farm-to-table produce with
            timeless culinary craft. From wood-fired sourdough to hand-rolled
            pasta, every plate leaves our kitchen with care.
          </p>
          <Link
            href="#about-preview"
            className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded border border-primary text-primary bg-transparent hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span className="font-label text-label-lg">
              Learn More About Us
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
