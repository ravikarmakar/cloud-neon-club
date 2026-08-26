"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  LayoutDashboard,
  User,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { formatRoleName, getRoleBadgeStyle } from "@/lib/auth-client";

interface NavbarUserMenuProps {
  user: any;
  userRoles: string[];
  isSuperAdmin: boolean;
  onSignOut: () => void;
  isSigningOut?: boolean;
}

export default function NavbarUserMenu({
  user,
  userRoles,
  isSuperAdmin,
  onSignOut,
  isSigningOut,
}: NavbarUserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const primaryRole = isSuperAdmin ? "super_admin" : userRoles.includes("faculty") ? "faculty" : "student";
  const badgeStyle = getRoleBadgeStyle(primaryRole);

  return (
    <div className="flex items-center gap-3">
      {/* Dedicated Super Admin Console Button on Desktop */}
      {isSuperAdmin && (
        <Link
          href="/dashboard/super-admin"
          className="hidden md:flex px-4 py-2 rounded-xl font-mono text-sm font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-400 transition-all shadow-[0_0_15px_rgba(251,191,36,0.25)] items-center gap-2 shrink-0"
        >
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          Super Admin
        </Link>
      )}

      {/* Pure Circular Avatar Trigger */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-cyan-400 p-[2px] hover:shadow-[0_0_20px_rgba(0,243,255,0.45)] hover:scale-105 transition-all group flex items-center justify-center shrink-0"
          aria-label="User account menu"
        >
          {user.image ? (
            <img
              src={user.image}
              alt={user.name || "User Avatar"}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#080c14] rounded-full flex items-center justify-center font-extrabold font-mono text-sm text-cyan-400">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
          )}
        </button>

        {/* Dropdown Menu Modal */}
        {isOpen && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-[#090e1c]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.95)] z-[100] font-mono text-xs animate-fadeIn">
            <div className="px-3 py-2 border-b border-white/10">
              <div className="flex items-center justify-between mb-1">
                <p className="font-bold text-white truncate text-xs">{user.name}</p>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${badgeStyle.bg} ${badgeStyle.text}`}
                >
                  {formatRoleName(primaryRole)}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 truncate">{user.email}</p>
            </div>

            <div className="py-1.5 space-y-1">
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                  <span>Dashboard</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
              </Link>

              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-purple-400" />
                  <span>Profile & Settings</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
              </Link>

              {isSuperAdmin && (
                <Link
                  href="/dashboard/super-admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-amber-400 font-bold bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-400" />
                    <span>Super Admin Console</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                </Link>
              )}
            </div>

            <div className="pt-1.5 border-t border-white/10">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onSignOut();
                }}
                disabled={isSigningOut}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/15 font-semibold transition-colors disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
