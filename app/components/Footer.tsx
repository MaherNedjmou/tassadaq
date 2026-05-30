'use client';

import Link from 'next/link';
import { Facebook, Mail, Instagram } from 'lucide-react';
import Image from 'next/image';
import logo from '@/public/logo.png';

const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-green-700 via-emerald-700 to-green-700 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Main Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          
          {/* Logo and Tagline */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <Image src={logo} alt="تَصَدَّق Logo" width={40} height={40} />
              <h3 className="text-2xl font-bold font-reemkufi text-green-50">
                تَصَدَّق
              </h3>
            </div>
            <p className="text-green-100 text-sm text-center md:text-right">
              منصة إلكترونية آمنة لربط المتصدقين بالمحتاجين
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="w-10 h-10 bg-green-600/50 rounded-full flex items-center justify-center hover:bg-green-500 transition-all duration-300 hover:scale-110"
              aria-label="Twitter"
            >
              <Mail className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 bg-green-600/50 rounded-full flex items-center justify-center hover:bg-green-500 transition-all duration-300 hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 bg-green-600/50 rounded-full flex items-center justify-center hover:bg-green-500 transition-all duration-300 hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-green-500/30 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center gap-4">
          <p className="text-sm text-green-100">
            © 2025 منصة تَصَدَّق. جميع الحقوق محفوظة.
          </p>
          {/* <p className="text-sm text-green-100">
            تم تطوير المنصة من طرف{" "}
            <Link
              href="https://www.linkedin.com/in/mahernedjmou"
              target="_blank"
              className="hover:text-green-200 transition-colors font-semibold underline decoration-green-300/50 hover:decoration-green-200"
            >
              Maher Nedjmou
            </Link>
          </p> */}
        </div>

      </div>
    </footer>
  );
};

export default Footer;