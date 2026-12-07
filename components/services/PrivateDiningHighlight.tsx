import Link from "next/link";
import Image from "next/image";

interface PrivateDiningHighlightProps {
  onOpenContact: () => void;
}

export default function PrivateDiningHighlight({
  onOpenContact,
}: PrivateDiningHighlightProps) {
  return (
    <section className="bg-primary text-on-primary py-16 lg:py-24">
      <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-5">
          <span className="font-label text-label-md text-accent uppercase tracking-widest">
            TAILORED HOSPITALITY
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
            Planning a Celebration or Group Gathering?
          </h2>
          <p className="font-body text-body-lg text-primary-container text-pretty">
            Whether you are hosting an intimate anniversary dinner, a corporate
            luncheon, or a weekend family feast, our culinary team crafts custom
            menus and attentive service around your table.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-accent text-on-accent hover:opacity-90 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <span className="font-label text-label-lg">Contact Us</span>
            </button>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-6 py-3 rounded border border-primary-container text-on-primary bg-transparent hover:bg-surface hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <span className="font-label text-label-lg">View Menu</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl border border-primary-hover bg-primary-hover">
          <Image
            src={"/special.jfif"}
            alt="Private courtyard dining table set for a group gathering at SAVORÉ"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
