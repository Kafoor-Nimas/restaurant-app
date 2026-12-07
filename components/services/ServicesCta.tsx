interface ServicesCtaProps {
  onOpenContact: () => void;
}

export default function ServicesCta({ onOpenContact }: ServicesCtaProps) {
  return (
    <section className="bg-surface-muted py-16 lg:py-20">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="bg-surface-card rounded-2xl border border-outline-variant p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-sm">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-card text-balance">
              Let Us Host Your Next Meal
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Reach out to our team for event inquiries, group bookings, or
              dietary requests.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
