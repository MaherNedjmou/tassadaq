'use client';

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import doner_bg from "@/public/doner-bg.png";
import need_bg from "@/public/need-bg.png";

export default function Home() {
  return (
    <main className="relative flex flex-row h-screen text-white font-bold text-2xl overflow-hidden">

      {/* 🌙 Floating Quran Verse */}
      <motion.div
        className="absolute top-12 left-1/2 -translate-x-1/2 text-center z-50"
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <p className="text-2xl md:text-4xl font-reemkufi leading-relaxed text-green-50 drop-shadow-md">
          " خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا "
        </p>
        <p className="text-sm text-green-100 mt-1 font-tajawal">﴿ التوبة:103 ﴾</p>
      </motion.div>

      {/* 🕌 Right panel - Donor */}
      <motion.div
        className="relative flex-1 overflow-hidden group"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.1, filter: "brightness(0.9) blur(2px)" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Image
            src={doner_bg}
            alt="Donor background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-green-900/60 group-hover:bg-green-800/70 transition-colors duration-700" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h2 className="text-4xl mb-4 font-reemkufi">متصدق</h2>
          <p className="text-lg mb-6 font-tajawal font-normal">ساهم في الخير بكل سهولة</p>
          <Link
            href="/donate"
            className="bg-white text-green-800 px-5 py-2 rounded-lg font-semibold hover:bg-green-100 transition"
          >
            تصدق الآن
          </Link>
        </div>
      </motion.div>

      {/* 🌾 Middle panel - In need */}
      <motion.div
        className="relative flex-1 overflow-hidden group"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.1, filter: "brightness(0.9) blur(2px)" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Image
            src={need_bg}
            alt="Need background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-yellow-700/70 group-hover:bg-yellow-600/70 transition-colors duration-700" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h2 className="text-4xl mb-4 font-reemkufi">محتاج</h2>
          <p className="text-lg mb-6 font-tajawal font-normal">اطلب المساعدة بسرية وكرامة</p>
          <Link
            href="/request"
            className="bg-white text-yellow-800 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-100 transition"
          >
            طلب مساعدة
          </Link>
        </div>
      </motion.div>

      {/* 🏢 Left panel - Organization */}
      <motion.div
        className="relative flex-1 overflow-hidden group"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.1, filter: "brightness(0.9) blur(2px)" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Image
            src={doner_bg}
            alt="Organization background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-800/70 transition-colors duration-700" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h2 className="text-4xl mb-4 font-reemkufi">مؤسسة متصدقة</h2>
          <p className="text-lg mb-6 font-tajawal font-normal">ساهموا بخدماتكم التطوعية</p>
          <Link
            href="/organization"
            className="bg-white text-blue-800 px-5 py-2 rounded-lg font-semibold hover:bg-blue-100 transition"
          >
            ساهم الآن
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
