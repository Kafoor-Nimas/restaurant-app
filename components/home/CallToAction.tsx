import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-primary text-on-primary py-16 lg:py-20">
      <div className="max-w-[1600px] mx-auto px-6 text-center flex flex-col items-center gap-5">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
          Ready for Something Delicious?
        </h2>
        <p className="font-body text-body-lg text-primary-container max-w-xl text-pretty">
          Explore our menu and discover your next favorite meal.
        </p>
        <Link
          href="#popular-menu"
          className="mt-2 inline-flex items-center justify-center px-7 py-3.5 rounded bg-accent text-on-accent hover:opacity-90 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          <span className="font-label text-label-lg">Explore Menu</span>
        </Link>
      </div>
    </section>
  );
}
