import { ReactNode } from "react";
import Image from "next/image";

interface AuthSplitCardProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  panelTitle: string;
  panelDescription: string;
  children: ReactNode;
}

export default function AuthSplitCard({
  imageSrc,
  imageAlt,
  eyebrow,
  panelTitle,
  panelDescription,
  children,
}: AuthSplitCardProps) {
  return (
    <div className="w-full max-w-4xl bg-surface-card text-on-surface-card rounded-xl border border-outline-variant shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Complementary Image Panel */}
      <div className="lg:col-span-5 flex flex-col bg-primary text-on-primary">
        <div className="relative flex-1 min-h-[220px]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="p-8 bg-primary flex flex-col gap-2">
          <span className="font-label text-label-md uppercase tracking-widest text-primary-container">
            {eyebrow}
          </span>
          <p className="font-headline text-headline-sm text-on-primary">{panelTitle}</p>
          <p className="font-body text-body-sm text-primary-container">{panelDescription}</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7">{children}</div>
    </div>
  );
}