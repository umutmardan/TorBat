'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/logo.png"
                  alt="TorBat Custom Tech Solutions"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain"
                />
                <span className="font-bold text-xl text-[var(--primary)] tracking-tight">TorBat</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[var(--primary)] font-medium transition-colors">Home</Link>
            <Link href="/services" className="text-gray-700 hover:text-[var(--primary)] font-medium transition-colors">Services</Link>
            <Link href="/about" className="text-gray-700 hover:text-[var(--primary)] font-medium transition-colors">About Us</Link>
            <Link href="/contact" className="text-gray-700 hover:text-[var(--primary)] font-medium transition-colors">Contact</Link>
            <Link
              href="/contact"
              className="bg-[var(--primary)] text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Request a Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-[var(--primary)] focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
            <Link
              href="/"
              className="block w-full text-center px-3 py-3 text-gray-700 hover:text-[var(--primary)] hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/services"
              className="block w-full text-center px-3 py-3 text-gray-700 hover:text-[var(--primary)] hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/about"
              className="block w-full text-center px-3 py-3 text-gray-700 hover:text-[var(--primary)] hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="block w-full text-center px-3 py-3 text-gray-700 hover:text-[var(--primary)] hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/contact"
              className="block w-full text-center mt-4 bg-[var(--primary)] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Request a Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
