export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex bg-surface-muted text-on-surface">
      {/* Add <AdminSidebar /> here when ready */}
      <main className="flex-1">{children}</main>
    </div>
  );
}