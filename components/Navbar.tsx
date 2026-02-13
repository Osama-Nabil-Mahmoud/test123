
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, HeartPulse } from 'lucide-react';
import { clsx } from 'clsx';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-slate-900 p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
            <HeartPulse size={24} />
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">
            Dr.<span className="text-teal-500">Portfolio</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-teal-500 transition-colors">Home</Link>
          <Link href="/projects" className="text-sm font-medium hover:text-teal-500 transition-colors">Case Studies</Link>
          <Link href="/#about" className="text-sm font-medium hover:text-teal-500 transition-colors">About</Link>
          <button 
            onClick={() => console.log('Consultation booked')}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all hover:shadow-lg"
          >
            Book a Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl">
          <Link href="/" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="/projects" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Case Studies</Link>
          <button 
            className="bg-slate-900 text-white w-full py-3 rounded-lg font-semibold"
            onClick={() => {
              console.log('Consultation booked');
              setIsMobileMenuOpen(false);
            }}
          >
            Book a Consultation
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
