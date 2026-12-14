interface CartHeaderProps {
  dishCount: number;
  totalItems: number;
}

export default function CartHeader({ dishCount, totalItems }: CartHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-6">
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-primary uppercase tracking-widest">
          ORDER REVIEW
        </span>
        <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Your Shopping Cart
        </h1>
      </div>
      <p className="font-body text-body-md text-on-surface-muted tabular-nums">
        {dishCount} {dishCount === 1 ? "dish" : "dishes"} · {totalItems}{" "}
        {totalItems === 1 ? "item" : "items"} selected
      </p>
    </div>
  );
}
