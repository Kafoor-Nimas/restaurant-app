import type { Metadata } from "next";
import AuthSplitCard from "@/components/auth/AuthSplitCard";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "SAVORÉ — Login",
  description: "Sign in to manage reservations, favorites, and seasonal updates at SAVORÉ.",
};

export default function LoginPage() {
  return (
    <AuthSplitCard
      imageSrc="https://lh3.googleusercontent.com/aida/ALJJyrCaGomg7HyU-Zfnqh0gtg8ZcfXg2yt8Ffgn5_Xv6bs1V6tHM4CUibaK_s6xYa0q1Ikx31eYvx-9nCypVECbiEP0p0OQPaWcKrO-xJ35u62ZWIoXD00bpySyQ3-xWvAOWjehmqmlhQf7Bm0AR1vWirRLQNYo7lruNZ1rwEKCNp_TuaKsZCAx7tWV8CCbEJqJP3lMMBfYvkDeAMUkvX9XppIof3cSIER9NvfwiCjOp-9isxvvjqhEzOftoxEbabI"
      imageAlt="SAVORÉ signature pan-seared salmon dish"
      eyebrow="SAVORÉ BISTRO"
      panelTitle="Good Food. Great Moments."
      panelDescription="Sign in to manage reservations, favorites, and seasonal updates."
    >
      <LoginForm />
    </AuthSplitCard>
  );
}