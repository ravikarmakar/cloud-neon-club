"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { hasRole } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import { Menu, X, LogIn } from "lucide-react";
import NavbarBrand from "./navbar/NavbarBrand";
import NavbarUserMenu from "./navbar/NavbarUserMenu";
import MobileNavbarDrawer, { NavLinkItem } from "./navbar/MobileNavbarDrawer";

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
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const user = session?.user as any;
  const userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];
  const isSuperAdmin = hasRole(userRoles, "super_admin");

  const navLinks: NavLinkItem[] = [
    { label: "About", href: "/#about" },
    { label: "Domains", href: "/#domains" },
    { label: "Events", href: "/#events" },
    { label: "Team", href: "/#team" },
    { label: "FAQ", href: "/#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full max-w-full">
      <div
        className={`w-full max-w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#050811]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "bg-[#050811]/60 backdrop-blur-md border-b border-white/5"
        }`}
      >
        {/* Desktop Header Layout */}
        <div className="hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 items-center justify-between w-full">
          {/* Brand Logo */}
          <NavbarBrand />

          {/* Desktop Center Navigation */}
          <nav className="flex items-center gap-1 font-mono">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop User Menu / Auth CTA */}
          <div className="flex items-center gap-3">
            {session && user ? (
              <NavbarUserMenu
                user={user}
                userRoles={userRoles}
                isSuperAdmin={isSuperAdmin}
                onSignOut={() => signOutMutation.mutate()}
                isSigningOut={signOutMutation.isPending}
              />
            ) : (
              <Link
                href="/auth/signin"
                className="px-5 py-2.5 font-mono text-sm font-extrabold text-black bg-cyan-400 hover:bg-cyan-300 transition-all rounded-xl shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:scale-105 flex items-center gap-2 shrink-0"
              >
                <LogIn className="w-4 h-4 text-black" />
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Header Layout */}
        <div className="flex md:hidden max-w-7xl mx-auto px-4 h-16 items-center justify-between w-full">
          {/* Left Side: Hamburger Icon + Brand Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6 text-cyan-400" />}
            </button>
            <NavbarBrand />
          </div>

          {/* Right Side: Avatar (if logged in) OR Login Button (if logged out) */}
          <div className="flex items-center">
            {session && user ? (
              <NavbarUserMenu
                user={user}
                userRoles={userRoles}
                isSuperAdmin={isSuperAdmin}
                onSignOut={() => signOutMutation.mutate()}
                isSigningOut={signOutMutation.isPending}
              />
            ) : (
              <Link
                href="/auth/signin"
                className="px-3.5 py-1.5 font-mono text-xs font-extrabold text-black bg-cyan-400 hover:bg-cyan-300 transition-all rounded-xl shadow-[0_0_12px_rgba(0,243,255,0.3)] flex items-center gap-1.5 shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-black" />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Modular Reusable Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <MobileNavbarDrawer
          navLinks={navLinks}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
