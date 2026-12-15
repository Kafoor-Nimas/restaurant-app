import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Suspense
        fallback={
          <header className="sticky top-0 z-40 h-20 bg-surface border-b border-outline-variant" />
        }
      >
        <Navbar />
      </Suspense>
      <main id="top" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
