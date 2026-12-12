import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, Category } from "@/data/menuData";

interface CategoriesProps {
  categories?: Category[];
}

export default function Categories({
  categories = CATEGORIES,
}: CategoriesProps) {
  return (
    <section
      id="categories"
      className="bg-surface-card py-16 lg:py-20 border-y border-outline-variant"
    >
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Explore Our Categories
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Something delicious for every craving.
            </p>
          </div>
          <Link
            href="/menu"
            className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-1.5"
          >
            <span>Browse all dishes</span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 items-stretch">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/menu?category=${encodeURIComponent(category.name)}`}
              className="group bg-surface text-on-surface rounded-lg border border-outline-variant p-3 flex flex-col items-center gap-3 text-center transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
            >
              <div className="relative w-full aspect-square rounded overflow-hidden bg-surface-muted">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
              </div>
              <h3 className="font-title text-title-md text-on-surface pb-1">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
