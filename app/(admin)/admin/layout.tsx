import "../../globals.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <main className="flex min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
