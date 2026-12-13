import type { Metadata } from "next";
import { Suspense } from "react";
import AuthSplitCard from "@/components/auth/AuthSplitCard";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "SAVORÉ — Login",
  description:
    "Sign in to manage reservations, favorites, and seasonal updates at SAVORÉ.",
};

export default function LoginPage() {
  return (
    <AuthSplitCard
      imageSrc={"/loginImage.jpg"}
      imageAlt="SAVORÉ signature pan-seared salmon dish"
      eyebrow="SAVORÉ BISTRO"
      panelTitle="Good Food. Great Moments."
      panelDescription="Sign in to manage reservations, favorites, and seasonal updates."
    >
      <Suspense
        fallback={
          <div className="p-8 sm:p-10 flex items-center justify-center font-body text-body-md text-on-surface-muted">
            Loading login form...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </AuthSplitCard>
  );
}
