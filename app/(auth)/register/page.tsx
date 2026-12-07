import type { Metadata } from "next";
import AuthSplitCard from "@/components/auth/AuthSplitCard";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "SAVORÉ — Create Your Account",
  description: "Create an account for faster inquiries, saved favorites, and chef tasting invites.",
};

export default function RegisterPage() {
  return (
    <AuthSplitCard
      imageSrc="https://lh3.googleusercontent.com/aida/ALJJyrC-vFNwhOLxTbFuxS4ahPDlCCE-uBF2X8CW463z8aXeASTv6ZiJVUUtQctL2tQpVGQ-daZxRppTA3SWh3WPMyF-d4bpSMG2R8tBuHB-dYJRZZuU1uVF2rwydNKm8AKvIhkY7K63NwJfp8YRIpuslyBopCgRShTkdZ4n-XCleHkJ06yv8TkG5p-gkEAQ6jLPTVtgqRTIeAKYYbCohsUjnCbsvLC_-huRPVrA8nxk8FaXv9Xbs_X7jo6e883oN8d1ec6G4g"
      imageAlt="Seasonal sourdough, antipasti, and aperitif welcome table at SAVORÉ"
      eyebrow="JOIN SAVORÉ"
      panelTitle="Taste Seasonal Craft"
      panelDescription="Create an account for faster inquiries, saved favorites, and chef tasting invites."
    >
      <RegisterForm />
    </AuthSplitCard>
  );
}