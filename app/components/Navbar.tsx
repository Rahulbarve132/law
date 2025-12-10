"use client";

import Link from "next/link";
import { Search, User, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-tr from-yellow-600 to-yellow-400 flex items-center justify-center">
              <span className="font-serif font-bold text-black text-xl">L</span>
            </div>
            <span className="font-serif text-xl tracking-wide text-white group-hover:text-yellow-400 transition-colors">
              Law & Verdict
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/verdicts"
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Verdicts
            </Link>
            <Link
              href="/journal"
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Legal Journal
            </Link>
            <div className="h-4 w-px bg-zinc-700"></div>
            <button className="text-zinc-300 hover:text-yellow-400 transition-colors">
              <Search size={20} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all group">
              <User size={18} className="text-zinc-400 group-hover:text-yellow-400" />
              <span className="text-xs font-medium text-zinc-300 group-hover:text-white">Sign In</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-300 hover:text-white"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-zinc-950 border-b border-zinc-800 p-4 md:hidden">
          <div className="flex flex-col space-y-4">
            <Link href="/dashboard" className="text-zinc-300 hover:text-yellow-400">Dashboard</Link>
            <Link href="/verdicts" className="text-zinc-300 hover:text-yellow-400">Verdicts</Link>
            <Link href="/journal" className="text-zinc-300 hover:text-yellow-400">Legal Journal</Link>
            <div className="h-px bg-zinc-800 my-2"></div>
             <Link href="/login" className="text-zinc-300 hover:text-yellow-400">Sign In</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
