'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navLinks = [
    { name: 'Overview', href: '#' },
    { name: 'Our Origin', href: '#' },
    { name: 'Process', href: '#' },
    { name: 'Menu', href: '#' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 h-16 flex items-center px-6 md:px-12 ${
          isScrolled || isMobileMenuOpen ? 'glass h-12 md:h-12' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
          {/* Logo */}
          <div className="text-white font-bold text-sm md:text-lg tracking-[0.2em] md:tracking-tight">
            THE MATCHA HOUSE
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 text-white/70 text-sm font-medium">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors uppercase tracking-widest text-[10px]">
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:block bg-white text-black px-4 md:px-5 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs font-bold tracking-tight hover:bg-white/90 transition-all uppercase">
              FIND A SHOP
            </button>
            
            {/* Hamburger Button */}
            <button 
              className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5 z-[70]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-white block rounded-full"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-white block rounded-full"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-white block rounded-full"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[55] glass pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-bold tracking-tighter text-white/90 hover:text-white"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="w-full bg-white text-black py-4 rounded-xl text-sm font-bold tracking-widest uppercase mt-8"
              >
                Find A Shop Near You
              </motion.button>
            </div>
            
            <div className="absolute bottom-12 left-8 right-8 flex justify-between items-center text-[10px] text-white/40 uppercase tracking-[0.2em]">
              <p>© 2026 THE MATCHA HOUSE</p>
              <div className="flex gap-4">
                <a href="#">IG</a>
                <a href="#">TW</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
