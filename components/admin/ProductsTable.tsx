"use client";

import Image from "next/image";
import Link from "next/link";
import { AdminProduct } from "@/data/adminProductsData";

interface ProductsTableProps {
  products: AdminProduct[];
  onToggleAvailability: (id: string) => void;
  onRequestDelete: (product: AdminProduct) => void;
}

export default function ProductsTable({
  products,
  onToggleAvailability,
  onRequestDelete,
}: ProductsTableProps) {
  return (
    <div className="bg-surface-card rounded-lg border border-outline-variant shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Product Image
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Product Name
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Category
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Price
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Availability
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                Created Date
              </th>
              <th className="py-3.5 px-5 font-label text-label-md text-on-surface-muted uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-outline-variant">
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 px-5 text-center font-body text-body-md text-on-surface-muted"
                >
                  No products match your current search or category filter.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const isAvailable = product.availability === "Available";
                return (
                  <tr key={product.id} className="hover:bg-surface/60 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="relative w-12 h-12 rounded overflow-hidden bg-surface-muted">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-3.5 px-5 font-title text-title-md text-on-surface-card">
                      {product.name}
                    </td>
                    <td className="py-3.5 px-5 font-body text-body-sm text-on-surface-muted">
                      {product.category}
                    </td>
                    <td className="py-3.5 px-5 font-title text-title-md text-primary tabular-nums">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-5">
                      <button
                        type="button"
                        onClick={() => onToggleAvailability(product.id)}
                        className={
                          isAvailable
                            ? "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md"
                            : "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-danger-container text-on-danger-container font-label text-label-md"
                        }
                      >
                        <span>{product.availability}</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-5 font-body text-body-sm text-on-surface-muted tabular-nums">
                      {product.createdDate}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href="/menu"
                          aria-label={`View ${product.name} on menu`}
                          title="View on menu"
                          className="w-8 h-8 rounded border border-outline-variant text-on-surface hover:bg-surface-muted flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            visibility
                          </span>
                        </Link>
                        <Link
                          href={`/admin/products/add?id=${product.id}`}
                          aria-label={`Edit ${product.name}`}
                          title="Edit product"
                          className="w-8 h-8 rounded border border-outline-variant text-primary hover:bg-primary-container flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            edit
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => onRequestDelete(product)}
                          aria-label={`Delete ${product.name}`}
                          title="Delete product"
                          className="w-8 h-8 rounded border border-outline-variant text-on-danger-container hover:bg-danger-container flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
