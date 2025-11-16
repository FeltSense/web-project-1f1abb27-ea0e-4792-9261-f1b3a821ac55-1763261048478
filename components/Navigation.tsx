'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    {/* Logo */}
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-gradient-to-br from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
        <span className="text-white font-serif text-lg font-bold">R</span>
      </div>
      <span className="font-serif text-xl font-semibold text-slate-900">Retail</span>
    </div>

    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-12">
      <a href="/" className="text-slate-700 hover:text-slate-900 transition-colors font-medium text-sm tracking-wide">
        Home
      </a>
      <a href="#services" className="text-slate-700 hover:text-slate-900 transition-colors font-medium text-sm tracking-wide">
        Services
      </a>
      <a href="#contact" className="text-slate-700 hover:text-slate-900 transition-colors font-medium text-sm tracking-wide">
        Contact
      </a>
    </div>

    {/* CTA Button + Mobile Menu Trigger */}
    <div className="flex items-center gap-4">
      <button className="hidden md:inline-flex px-6 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all duration-300 font-medium text-sm shadow-sm hover:shadow-md">
        Get Started
      </button>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>

  {/* Mobile Navigation */}
  <div className="md:hidden border-t border-slate-200/50 bg-white/95 backdrop-blur-sm">
    <div className="px-6 py-4 space-y-3 flex flex-col">
      <a href="/" className="text-slate-700 hover:text-slate-900 transition-colors font-medium py-2">
        Home
      </a>
      <a href="#services" className="text-slate-700 hover:text-slate-900 transition-colors font-medium py-2">
        Services
      </a>
      <a href="#contact" className="text-slate-700 hover:text-slate-900 transition-colors font-medium py-2">
        Contact
      </a>
      <button className="w-full mt-2 px-6 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all duration-300 font-medium text-sm">
        Get Started
      </button>
    </div>
  </div>
</nav>
  );
}