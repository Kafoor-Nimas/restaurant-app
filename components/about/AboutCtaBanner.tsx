import Link from "next/link";

export default function AboutCtaBanner() {
  return (
    <section className="bg-primary text-on-primary rounded-xl p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex flex-col gap-2 text-center md:text-left">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
          Taste Our Story for Yourself
        </h2>
        <p className="font-body text-body-lg text-primary-container text-pretty">
          Explore our seasonal menu or visit us on Mercer Street for lunch and dinner.
        </p>
      </div>
      <Link
        href="/menu"
        className="shrink-0 inline-flex items-center justify-center px-7 py-3.5 rounded bg-accent text-on-accent hover:opacity-90 transition-opacity"
      >
        <span className="font-label text-label-lg">Explore Our Menu</span>
      </Link>
    </section>
  );
}