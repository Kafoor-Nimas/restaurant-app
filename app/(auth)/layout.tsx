import AuthHeader from "@/components/auth/AuthHeader";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AuthHeader />
      <main className="flex-1 flex items-center justify-center px-6 py-8">
        {children}
      </main>
    </>
  );
}