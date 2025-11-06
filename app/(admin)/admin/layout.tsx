import "../../globals.css";
import AdminSidebar from "@/app/components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <AdminSidebar />
          {/* Main Content */}
          <main className="flex-1 lg:mr-64 bg-gray-50">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
