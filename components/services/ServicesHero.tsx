import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary">
      <Image
        src={"/services-hero.jfif"}
        alt="Warm European bistro dining room at SAVORÉ"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 py-20 lg:py-28 flex flex-col items-start gap-5">
        <span className="font-label text-label-md text-on-accent bg-accent uppercase tracking-widest px-3.5 py-1.5 rounded-full">
          HOSPITALITY &amp; DINING
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance max-w-2xl">
          Our Services
        </h1>
        <p className="font-body text-body-lg text-primary-container max-w-xl text-pretty">
          Discover the services we provide to make every dining experience
          special.
        </p>
      </div>
    </section>
  );
}
