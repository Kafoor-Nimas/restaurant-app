import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-surface py-12 lg:py-20">
      <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <span className="font-label text-label-md text-primary uppercase tracking-widest bg-surface-muted px-3.5 py-1.5 rounded-full">
            WELCOME TO SAVORÉ
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            Where Every Bite Becomes a Beautiful Memory.
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            Discover delicious meals prepared with fresh ingredients, passion
            and love. Experience exceptional food and unforgettable moments.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="#popular-menu"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">Explore Our Menu</span>
            </Link>
            <Link
              href="#about-preview"
              className="inline-flex items-center justify-center px-6 py-3 rounded border border-primary text-primary bg-transparent hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">Discover More</span>
            </Link>
          </div>
          <p className="font-label text-label-md text-on-surface-muted pt-2">
            Fresh Ingredients &nbsp;|&nbsp; Quality Food &nbsp;|&nbsp; Great
            Experience
          </p>
        </div>

        {/* Right Food Photography */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-md border border-outline-variant bg-surface-card">
            <Image
              src={"/hero2.jfif"}
              alt="SAVORÉ signature pan-seared herb salmon with seasonal roasted vegetables"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
