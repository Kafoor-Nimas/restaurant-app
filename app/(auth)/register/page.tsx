import type { Metadata } from "next";
import AuthSplitCard from "@/components/auth/AuthSplitCard";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "SAVORÉ — Create Your Account",
  description:
    "Create an account for faster inquiries, saved favorites, and chef tasting invites.",
};

export default function RegisterPage() {
  return (
    <AuthSplitCard
      imageSrc={"/registerImage.jpg"}
      imageAlt="Seasonal sourdough, antipasti, and aperitif welcome table at SAVORÉ"
      eyebrow="JOIN SAVORÉ"
      panelTitle="Taste Seasonal Craft"
      panelDescription="Create an account for faster inquiries, saved favorites, and chef tasting invites."
    >
      <RegisterForm />
    </AuthSplitCard>
  );
}
