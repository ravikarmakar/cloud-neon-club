"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { hasRole } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import { Cloud, Menu, X, Sparkles, LogOut, LayoutDashboard, LogIn } from "lucide-react";

interface NavbarProps {
  onOpenJoinModal?: () => void;
}

export default function Navbar({ onOpenJoinModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session } = useAuthSession();
  const signOutMutation = useSignOutMutation();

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

  const user = session?.user as any;
  const userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#080c14]/85 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-lg shadow-cyan-950/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] group-hover:shadow-[0_0_20px_rgba(0,243,255,0.6)] transition-all duration-300">
              <div className="w-full h-full bg-[#080c14] rounded-[11px] flex items-center justify-center">
                <Cloud className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-lg font-bold tracking-tight text-white flex items-center gap-1">
                CLOUD <span className="text-cyan-400">NEON</span>
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider -mt-1">
                COLLEGE CLUB
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-sm">
            <Link href="/#about" className="text-gray-300 hover:text-cyan-400 transition-colors">
              /about
            </Link>
            <Link href="/#domains" className="text-gray-300 hover:text-cyan-400 transition-colors">
              /domains
            </Link>
            <Link href="/#events" className="text-gray-300 hover:text-cyan-400 transition-colors">
              /events
            </Link>
            <Link href="/#team" className="text-gray-300 hover:text-cyan-400 transition-colors">
              /team
            </Link>
            <Link href="/#faq" className="text-gray-300 hover:text-cyan-400 transition-colors">
              /faq
            </Link>
          </nav>

          {/* Action CTA / User Profile Dropdown */}
          <div className="hidden md:flex items-center gap-4">
            {session && user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0b1220] border border-cyan-500/30 hover:border-cyan-400 transition-all text-xs font-mono font-semibold"
                >
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-400 to-purple-500 text-black flex items-center justify-center font-bold text-xs">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className="text-white">{user.name}</span>
                  <div className="flex gap-1">
                    {hasRole(userRoles, "student") && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-400 border border-cyan-400/30">
                        Student
                      </span>
                    )}
                    {hasRole(userRoles, "faculty") && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-purple-500/20 text-purple-400 border border-purple-400/30">
                        Faculty
                      </span>
                    )}
                    {hasRole(userRoles, "super_admin") && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-400 border border-amber-400/30 font-mono font-bold">
                        Super Admin
                      </span>
                    )}
                  </div>
                </Link>
                <Link
                  href="/dashboard"
                  className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all"
                  title="Dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => signOutMutation.mutate()}
                  disabled={signOutMutation.isPending}
                  className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all disabled:opacity-50"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/signin"
                  className="px-4 py-2 rounded-xl font-mono text-xs font-semibold text-gray-300 hover:text-white bg-[#0b1220] border border-gray-800 hover:border-cyan-500/50 transition-all flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-cyan-400" />
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="relative inline-flex items-center gap-2 px-5 py-2 rounded-xl font-mono text-xs font-bold text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                >
                  <Sparkles className="w-3.5 h-3.5 fill-black" />
                  JOIN CLUB
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-cyan-400"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080c14]/95 backdrop-blur-xl border-t border-cyan-500/20 px-4 pt-4 pb-6 mt-3 space-y-3 font-mono text-sm animate-fadeIn">
          <Link
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-cyan-400 py-2 border-b border-gray-800"
          >
            /about
          </Link>
          <Link
            href="/#domains"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-cyan-400 py-2 border-b border-gray-800"
          >
            /domains
          </Link>
          <Link
            href="/#events"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-cyan-400 py-2 border-b border-gray-800"
          >
            /events
          </Link>
          <Link
            href="/#team"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-cyan-400 py-2 border-b border-gray-800"
          >
            /team
          </Link>
          <Link
            href="/#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-300 hover:text-cyan-400 py-2 border-b border-gray-800"
          >
            /faq
          </Link>

          {session && user ? (
            <div className="pt-2 space-y-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-semibold text-black bg-cyan-400"
              >
                <LayoutDashboard className="w-4 h-4" />
                MY DASHBOARD ({user.name})
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  signOutMutation.mutate();
                }}
                disabled={signOutMutation.isPending}
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/30"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="pt-2 grid grid-cols-2 gap-2">
              <Link
                href="/auth/signin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl font-mono text-xs font-semibold text-white bg-gray-800 border border-gray-700"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl font-mono text-xs font-semibold text-black bg-cyan-400"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
