import type { Metadata } from "next";
import {Tajawal, Reem_Kufi } from "next/font/google";
import "../globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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

export const metadata: Metadata = {
  title: "تَصَدَّق | Tassadaq",
  description: "منصة إلكترونية تربط بين المتصدقين والمحتاجين بطريقة آمنة وشفافة، لتسهيل عملية الصدقة وإيصال المساعدة لمستحقيها",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${tajawal.variable} ${reemkufi.variable} font-tajawal min-h-screen antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        
      </body>
    </html>
  );
}
