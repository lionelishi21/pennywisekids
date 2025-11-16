"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "Courses" },
    { href: "/about", label: "About Us" },
    { href: "/app", label: "Mobile App" },
    { href: "/signin", label: "Sign In" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-purple-200/50 bg-white/80 backdrop-blur-lg shadow-lg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-pink-400 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <span className="text-2xl">💰</span>
            </div>
            <div>
              <div className="text-xl font-bold text-pink-600">
                PennyWiseKids
              </div>
              <div className="text-xs text-zinc-500">Custodial investing for kids</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                  isActive(link.href)
                    ? "bg-pink-400 text-white shadow-lg scale-105"
                    : "text-zinc-700 hover:bg-pink-50 hover:scale-105"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/signup"
              className="ml-2 px-6 py-2 rounded-xl bg-pink-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-pink-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl font-semibold transition-all ${
                  isActive(link.href)
                    ? "bg-pink-400 text-white shadow-lg"
                    : "text-zinc-700 hover:bg-pink-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl bg-pink-500 text-white font-semibold shadow-lg text-center"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

