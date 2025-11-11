'use client';

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import doner_bg from "@/public/doner-bg.png";
import need_bg from "@/public/need-bg.png";
import org_bg from "@/public/org-bg.png";

export default function Home() {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }) as const,
  };

  return (
    <main className="relative flex flex-col md:flex-row min-h-screen md:h-screen text-white font-bold text-2xl overflow-hidden">
      {/* Floating Quran Verse */}
      <motion.div
        className="absolute top-4 md:top-12 left-1/2 -translate-x-1/2 text-center z-50 px-4 w-full max-w-4xl"
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-reemkufi leading-relaxed text-green-50 drop-shadow-md">
          " خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا "
        </p>
        <p className="hidden md:block text-xs md:text-sm text-green-100 mt-1 font-tajawal">﴿ التوبة:103 ﴾</p>
      </motion.div>

      {/* Donor Panel */}
      <div className="relative flex-1 min-h-[33vh] md:min-h-0 overflow-hidden group">
        {/* Background with hover scale + filter */}
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110 group-hover:brightness-90">
          <Image src={doner_bg} alt="Donor background" fill className="object-cover" priority />
        </div>
        <div className="absolute inset-0 bg-green-900/60 group-hover:bg-green-800/70 transition-colors duration-700" />

        {/* Animated Text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 py-12 md:py-6">
          <motion.h2
            className="text-3xl md:text-4xl mb-3 md:mb-4 font-reemkufi"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            متصدق
          </motion.h2>
          <motion.p
            className="text-base md:text-lg mb-4 md:mb-6 font-tajawal font-normal"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            ساهم في الخير بكل سهولة
          </motion.p>
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.6}
          >
            <Link
              href="/donate"
              className="bg-white text-green-800 px-6 py-2.5 md:px-5 md:py-2 rounded-lg font-semibold hover:bg-green-100 transition text-base md:text-xl"
            >
              تصدق الآن
            </Link>
          </motion.div>
        </div>
      </div>

      {/* In Need Panel */}
      <div className="relative flex-1 min-h-[33vh] md:min-h-0 overflow-hidden group">
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110 group-hover:brightness-90">
          <Image src={need_bg} alt="Need background" fill className="object-cover" priority />
        </div>
        <div className="absolute inset-0 bg-yellow-700/70 group-hover:bg-yellow-600/70 transition-colors duration-700" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 py-12 md:py-6">
          <motion.h2
            className="text-3xl md:text-4xl mb-3 md:mb-4 font-reemkufi"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            محتاج
          </motion.h2>
          <motion.p
            className="text-base md:text-lg mb-4 md:mb-6 font-tajawal font-normal"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            اطلب المساعدة بسرية وكرامة
          </motion.p>
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.6}
          >
            <Link
              href="/request"
              className="bg-white text-yellow-800 px-6 py-2.5 md:px-5 md:py-2 rounded-lg font-semibold hover:bg-yellow-100 transition text-base md:text-xl"
            >
              اطلب المساعدة
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Organization Panel */}
      <div className="relative flex-1 min-h-[33vh] md:min-h-0 overflow-hidden group">
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110 group-hover:brightness-90">
          <Image src={org_bg} alt="Organization background" fill className="object-cover" priority />
        </div>
        <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-800/70 transition-colors duration-700" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 py-12 md:py-6">
          <motion.h2
            className="text-3xl md:text-4xl mb-3 md:mb-4 font-reemkufi"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            مؤسسة متصدقة
          </motion.h2>
          <motion.p
            className="text-base md:text-lg mb-4 md:mb-6 font-tajawal font-normal"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            ساهموا بخدماتكم التطوعية
          </motion.p>
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0.6}
          >
            <Link
              href="/organization"
              className="bg-white text-blue-800 px-6 py-2.5 md:px-5 md:py-2 rounded-lg font-semibold hover:bg-blue-100 transition text-base md:text-xl"
            >
              ساهم الآن
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}