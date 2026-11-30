
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b relative z-50">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 min-w-0" onClick={() => setMenuOpen(false)}>
            <img src="/shaheen-logo.png" alt="" className="h-11 sm:h-14 w-auto shrink-0" />
            <div className="min-w-0 leading-tight">
              <div className="font-bold text-blue-700 text-sm sm:text-lg md:text-xl whitespace-nowrap">
                Shaheen Enterprises
              </div>
              <div className="hidden sm:block text-xs text-gray-500 font-medium">
                Natural Casings
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
              Products
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer">
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-sm text-gray-600 whitespace-nowrap">
              ISO 9001-2008 Certified
            </div>
            <Link href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
              Get Quote
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={menuOpen ? 'ri-close-line text-2xl' : 'ri-menu-line text-2xl'}></i>
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden mt-3 pt-3 border-t border-gray-100 flex flex-col">
            <Link href="/" onClick={() => setMenuOpen(false)} className="px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 hover:text-blue-600 rounded-lg cursor-pointer">
              Home
            </Link>
            <Link href="/products" onClick={() => setMenuOpen(false)} className="px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 hover:text-blue-600 rounded-lg cursor-pointer">
              Products
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 hover:text-blue-600 rounded-lg cursor-pointer">
              Contact
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-2 bg-blue-600 text-white px-4 py-3 rounded-lg text-center font-semibold hover:bg-blue-700 cursor-pointer">
              Get Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
