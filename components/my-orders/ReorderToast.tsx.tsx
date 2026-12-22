import Link from "next/link";

interface ReorderToastProps {
  message: string | null;
}

export default function ReorderToast({ message }: ReorderToastProps) {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3"
      role="status"
    >
      <span
        className="material-symbols-outlined text-accent text-title-lg"
        aria-hidden="true"
      >
        shopping_bag
      </span>
      <span className="font-body text-body-sm">{message}</span>
      <Link
        href="/cart"
        className="font-label text-label-md text-accent underline ml-2"
      >
        View Cart
      </Link>
    </div>
  );
}
