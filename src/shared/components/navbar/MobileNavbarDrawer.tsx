"use client";

import Link from "next/link";

export interface NavLinkItem {
  label: string;
  href: string;
}

interface MobileNavbarDrawerProps {
  navLinks: NavLinkItem[];
  onClose: () => void;
}

export default function MobileNavbarDrawer({
  navLinks,
  onClose,
}: MobileNavbarDrawerProps) {
  return (
    <div className="md:hidden bg-[#050811]/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-2 pb-5 space-y-1 font-mono text-xs animate-fadeIn w-full max-w-full overflow-x-hidden">
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          onClick={onClose}
          className="block text-gray-300 hover:text-cyan-400 py-3 border-b border-white/5 uppercase tracking-wider font-bold transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
