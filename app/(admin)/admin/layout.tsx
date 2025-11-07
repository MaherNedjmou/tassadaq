import "../../globals.css";
import {Tajawal, Reem_Kufi } from "next/font/google";
import AdminSidebar from "@/app/components/AdminSidebar";

const tajawal = Tajawal({ 
  subsets: ["arabic"], 
  weight: ["400", "500", "700"], 
  variable: "--font-tajawal",
});

const reemkufi = Reem_Kufi({ 
  subsets: ["arabic"], 
  weight: ["500", "700"], 
  variable: "--font-reemkufi",
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <div className={`${tajawal.variable} ${reemkufi.variable} font-tajawal flex min-h-screen`}>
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
