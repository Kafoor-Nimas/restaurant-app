import Link from "next/link";

export default function AuthHeader() {
  return (
    <header className="py-6 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              restaurant
            </span>
          </span>
          <span className="font-display text-headline-sm tracking-tight text-primary">
            SAVORÉ
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Home</span>
        </Link>
      </div>
    </header>
  );
}