import { FEATURES } from "@/data/menuData";

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-surface-card py-16 lg:py-20 border-y border-outline-variant"
    >
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            More Than Just Great Food
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Every detail in our kitchen and dining room is crafted for warmth
            and quality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="bg-surface text-on-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4 h-full"
            >
              <div className="w-12 h-12 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-headline-sm"
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">
                {feature.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
