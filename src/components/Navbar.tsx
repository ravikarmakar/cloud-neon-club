"use client";

import { useState, useEffect } from "react";
import { Cloud, Menu, X, Sparkles, Terminal } from "lucide-react";

interface NavbarProps {
  onOpenJoinModal: () => void;
}

export default function Navbar({ onOpenJoinModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#080c14]/80 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-lg shadow-cyan-950/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] group-hover:shadow-[0_0_20px_rgba(0,243,255,0.6)] transition-all duration-300">
              <div className="w-full h-full bg-[#080c14] rounded-[11px] flex items-center justify-center">
                <Cloud className="w-5 h-5 text-neon-cyan group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-lg font-bold tracking-tight text-white flex items-center gap-1">
                CLOUD <span className="text-neon-cyan neon-glow-cyan">NEON</span>
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider -mt-1">
                COLLEGE CLUB
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-sm">
            <a
              href="#about"
              className="text-gray-300 hover:text-neon-cyan transition-colors"
            >
              /about
            </a>
            <a
              href="#domains"
              className="text-gray-300 hover:text-neon-cyan transition-colors"
            >
              /domains
            </a>
            <a
              href="#events"
              className="text-gray-300 hover:text-neon-cyan transition-colors"
            >
              /events
            </a>
            <a
              href="#team"
              className="text-gray-300 hover:text-neon-cyan transition-colors"
            >
              /team
            </a>
            <a
              href="#faq"
              className="text-gray-300 hover:text-neon-cyan transition-colors"
            >
              /faq
            </a>
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenJoinModal}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-black bg-gradient-to-r from-neon-cyan to-cyan-400 hover:from-cyan-300 hover:to-neon-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.7)] hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-black" />
              JOIN CLUB
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-neon-cyan"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-cyan-500/20 px-4 pt-4 pb-6 mt-3 space-y-3 font-mono text-sm animate-fadeIn">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-neon-cyan py-2 border-b border-gray-800"
          >
            /about
          </a>
          <a
            href="#domains"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-neon-cyan py-2 border-b border-gray-800"
          >
            /domains
          </a>
          <a
            href="#events"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-neon-cyan py-2 border-b border-gray-800"
          >
            /events
          </a>
          <a
            href="#team"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-neon-cyan py-2 border-b border-gray-800"
          >
            /team
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-neon-cyan py-2 border-b border-gray-800"
          >
            /faq
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenJoinModal();
            }}
            className="w-full mt-4 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-semibold text-black bg-neon-cyan shadow-[0_0_20px_rgba(0,243,255,0.5)]"
          >
            <Terminal className="w-4 h-4" />
            JOIN CLUB NOW
          </button>
        </div>
      )}
    </header>
  );
}
