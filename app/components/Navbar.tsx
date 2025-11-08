'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import logo from '@/public/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <motion.div
        className="flex items-center"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <Image src={logo} alt="Logo" width={60} height={60} />
      </motion.div>

      {/* Brand Name */}
      <motion.div
        className="flex items-center"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1
          className={`hidden md:block text-2xl font-bold font-reemkufi transition-colors duration-300 ${
            scrolled ? 'text-green-700' : 'text-gray-50'
          }`}
        >
          تَصَدَّق | Tassadaq
        </h1>

        {scrolled && (
          <motion.div
            className="flex md:hidden items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-xl font-bold font-reemkufi text-green-700">
              تَصَدَّق | Tassadaq
            </h1>
          </motion.div>
        )}

      </motion.div>
    </motion.nav>
  );
};

export default Navbar;