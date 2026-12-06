import Link from "next/link";
import Image from "next/image";

export default function CallToAction() {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="relative rounded-xl overflow-hidden shadow-md border border-outline-variant bg-primary text-on-primary min-h-[340px] flex items-center">
          <Image
            src={"/call-to-action.jfif"}
            alt="Candlelit evening dinner table at SAVORÉ with handmade pasta, sourdough, and wine"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40" />

          <div className="relative z-10 max-w-xl p-8 sm:p-12 lg:p-16 flex flex-col items-start gap-5">
            <span className="font-label text-label-md uppercase tracking-widest text-primary-container bg-primary-hover/90 px-3.5 py-1.5 rounded-full">
              DINE IN OR ORDER ONLINE
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              Ready for Something Delicious?
            </h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              Explore our menu and discover your next favorite meal.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-accent text-on-accent hover:opacity-90 transition-opacity duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore Menu</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-primary-container text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
