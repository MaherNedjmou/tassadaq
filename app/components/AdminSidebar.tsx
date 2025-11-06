'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DollarSign, Users, Building2, BarChart3, LogOut, Menu, X } from 'lucide-react';

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleNavClick = (href: string) => {
    closeSidebar();
  };

  const navLinks = [
    { href: '/admin', label: 'الإحصائيات', icon: BarChart3 },
    { href: '/admin/donations', label: 'الصدقات', icon: DollarSign },
    { href: '/admin/requests', label: 'طلبات المساعدة', icon: Users },
    { href: '/admin/organizations', label: 'المؤسسات المتصدقة', icon: Building2 },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 transition"
        aria-label="فتح القائمة"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 right-0 z-40
          w-64 bg-linear-to-b from-green-100 to-emerald-200
          h-screen shadow-2xl flex flex-col p-6
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo / Title */}
        <div className="mb-10">
          <div className="flex items-center justify-center w-20 h-20 bg-linear-to-br from-green-600 to-emerald-600 rounded-2xl mx-auto mb-4 shadow-xl">
            <svg 
              className="w-12 h-12 text-white" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h2 className="text-center text-green-800 font-bold text-xl font-reemkufi">لوحة التحكم</h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg 
                  transition font-normal group relative font-tajawal
                  ${
                    isActive
                      ? 'text-green-700 bg-white shadow-md scale-105'
                      : 'text-slate-700 hover:text-green-700 hover:bg-white/50 hover:scale-105 hover:shadow-md'
                  }
                `}
              >
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Spacer pushes content to bottom */}
        <div className="flex-1" />

        {/* Logout Button */}
        <Link
          href="/login-admin"
          onClick={closeSidebar}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-linear-to-r from-red-500 to-red-600 text-white font-medium font-tajawal rounded-lg hover:from-red-600 hover:to-red-700 transition shadow-md hover:shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </Link>
      </aside>
    </>
  );
}