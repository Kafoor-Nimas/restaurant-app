export default function MenuHeader() {
  return (
    <section className="bg-surface pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-outline-variant">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col items-center text-center gap-4">
        <span className="font-label text-label-md text-primary uppercase tracking-widest bg-surface-muted px-3.5 py-1.5 rounded-full">
          DIGITAL MENU
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          Explore Our Delicious Menu
        </h1>
        <p className="font-body text-body-lg text-on-surface-muted max-w-2xl text-pretty">
          Discover freshly prepared dishes made to satisfy every craving.
        </p>
      </div>
    </section>
  );
}
