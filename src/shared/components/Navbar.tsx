"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { hasRole, formatRoleName, getRoleBadgeStyle, getRoleDashboardPath } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import {
  Cloud,
  Menu,
  X,
  Sparkles,
  LogOut,
  LayoutDashboard,
  LogIn,
  ChevronDown,
  GraduationCap,
  Building,
  ShieldAlert,
  Mail,
  User,
} from "lucide-react";

interface NavbarProps {
  onOpenJoinModal?: () => void;
}

export default function Navbar({ onOpenJoinModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Close avatar dropdown menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAvatarMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const user = session?.user as any;
  const userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];
  const isStudent = hasRole(userRoles, "student");
  const isFaculty = hasRole(userRoles, "faculty");
  const isSuperAdmin = hasRole(userRoles, "super_admin");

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

          {/* Action CTA / Avatar Dropdown */}
          <div className="hidden md:flex items-center gap-4">
            {session && user ? (
              <div className="relative" ref={dropdownRef}>
                {/* Avatar Toggle Button */}
                <button
                  onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                  className="flex items-center gap-2 p-1.5 pr-2.5 rounded-full bg-[#0b1220] border border-cyan-500/30 hover:border-cyan-400 focus:outline-none transition-all shadow-[0_0_15px_rgba(0,243,255,0.15)] group"
                  aria-label="User account menu"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User Avatar"}
                      className="w-9 h-9 rounded-full object-cover border border-cyan-400"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 via-cyan-500 to-purple-600 text-black font-bold font-mono text-sm flex items-center justify-center shadow-inner">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 text-cyan-400 transition-transform duration-200 ${
                      avatarMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {avatarMenuOpen && (
                  <div className="absolute right-0 mt-3 w-72 bg-[#0b1220]/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.6)] z-50 font-sans animate-fadeIn">
                    {/* User Info Header with Name and Email */}
                    <div className="pb-3 border-b border-gray-800">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 via-cyan-500 to-purple-600 text-black font-bold font-mono text-base flex items-center justify-center shrink-0">
                          {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-mono text-sm font-bold text-white truncate">
                            {user.name}
                          </h4>
                          <p className="text-xs text-gray-400 truncate flex items-center gap-1">
                            <Mail className="w-3 h-3 text-cyan-400 shrink-0" />
                            {user.email}
                          </p>
                        </div>
                      </div>

                      {/* Dynamic Role Badges */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {userRoles.map((roleSlug) => {
                          const style = getRoleBadgeStyle(roleSlug);
                          return (
                            <span
                              key={roleSlug}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${style.bg} ${style.text} border ${style.border}`}
                            >
                              {formatRoleName(roleSlug)}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dynamic Menu Options */}
                    <div className="py-2 space-y-1 font-mono text-xs">
                      <Link
                        href="/dashboard"
                        onClick={() => setAvatarMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-cyan-500/10 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                        Main Dashboard
                      </Link>

                      <Link
                        href="/profile"
                        onClick={() => setAvatarMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-cyan-500/10 transition-colors"
                      >
                        <User className="w-4 h-4 text-purple-400" />
                        My Profile & Settings
                      </Link>

                      {isSuperAdmin && (
                        <Link
                          href="/dashboard/super-admin"
                          onClick={() => setAvatarMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-amber-400 font-bold bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
                        >
                          <ShieldAlert className="w-4 h-4 text-amber-400" />
                          Super Admin Console
                        </Link>
                      )}

                      {userRoles.map((roleSlug) => {
                        if (roleSlug === "super_admin") return null;
                        const path = getRoleDashboardPath(roleSlug);
                        const style = getRoleBadgeStyle(roleSlug);
                        return (
                          <Link
                            key={roleSlug}
                            href={path}
                            onClick={() => setAvatarMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-cyan-500/10 transition-colors"
                          >
                            <ShieldAlert className={`w-4 h-4 ${style.text}`} />
                            {formatRoleName(roleSlug)} Portal
                          </Link>
                        );
                      })}
                    </div>

                    {/* Logout Option */}
                    <div className="pt-2 border-t border-gray-800">
                      <button
                        onClick={() => {
                          setAvatarMenuOpen(false);
                          signOutMutation.mutate();
                        }}
                        disabled={signOutMutation.isPending}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 font-mono text-xs font-semibold transition-colors disabled:opacity-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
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
            <div className="pt-2 space-y-3">
              <div className="p-3 bg-[#0b1220] border border-cyan-500/20 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 text-black font-bold font-mono text-sm flex items-center justify-center shrink-0">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs font-bold text-white truncate">{user.name}</div>
                  <div className="text-[11px] text-gray-400 truncate flex items-center gap-1">
                    <Mail className="w-3 h-3 text-cyan-400 shrink-0" />
                    {user.email}
                  </div>
                </div>
              </div>

              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-black bg-cyan-400"
              >
                <LayoutDashboard className="w-4 h-4" />
                Main Dashboard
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
