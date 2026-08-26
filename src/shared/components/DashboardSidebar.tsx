"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X, LogOut, LucideIcon } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  icon?: LucideIcon | React.ReactNode;
  badge?: React.ReactNode | string | number;
  badgeColor?: "cyan" | "purple" | "amber" | "emerald" | "red";
  accentColor?: "cyan" | "purple" | "amber" | "emerald";
  href?: string;
  onClick?: () => void;
  hidden?: boolean;
}

export interface SidebarBrand {
  title: React.ReactNode | string;
  subtitle?: string;
  icon?: LucideIcon | React.ReactNode;
  href?: string;
  accentColor?: "cyan" | "purple" | "amber" | "emerald";
}

export interface UserMenuItem {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "amber" | "purple" | "cyan" | "danger";
  dividerAfter?: boolean;
}

export interface SidebarUser {
  name: string;
  email: string;
  avatar?: string | React.ReactNode;
  badge?: string | React.ReactNode;
  badgeColor?: "cyan" | "purple" | "amber" | "emerald";
  menuItems?: UserMenuItem[];
  onSignOut?: () => void;
  isSigningOut?: boolean;
}

export interface DashboardSidebarProps {
  brand: SidebarBrand;
  items: NavItem[];
  activeId: string;
  onSelectId?: (id: string) => void;
  user?: SidebarUser;
  isOpen: boolean;
  onClose: () => void;
  theme?: "cyan" | "amber" | "purple" | "emerald";
  className?: string;
}

export default function DashboardSidebar({
  brand,
  items,
  activeId,
  onSelectId,
  user,
  isOpen,
  onClose,
  theme = "cyan",
  className = "",
}: DashboardSidebarProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close popup menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    if (userMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userMenuOpen]);

  // Color Map Utilities
  const themeBorderMap: Record<string, string> = {
    cyan: "border-cyan-500/20",
    amber: "border-amber-500/20",
    purple: "border-purple-500/20",
    emerald: "border-emerald-500/20",
  };

  const themeBgMap: Record<string, string> = {
    cyan: "bg-[#0b1220]/95",
    amber: "bg-[#090d16]/95",
    purple: "bg-[#0f0a1c]/95",
    emerald: "bg-[#07130f]/95",
  };

  const activeColorStyles: Record<string, string> = {
    cyan: "bg-cyan-500/15 border-cyan-400/40 text-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.15)]",
    purple: "bg-purple-500/15 border-purple-400/40 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]",
    amber: "bg-amber-500/15 border-amber-400/40 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.15)]",
    emerald: "bg-emerald-500/15 border-emerald-400/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]",
  };

  const iconColorStyles: Record<string, string> = {
    cyan: "text-cyan-400",
    purple: "text-purple-400",
    amber: "text-amber-400",
    emerald: "text-emerald-400",
  };

  const badgeColorStyles: Record<string, string> = {
    cyan: "bg-cyan-500/15 text-cyan-400 border-cyan-400/40",
    purple: "bg-purple-500/15 text-purple-400 border-purple-400/40",
    amber: "bg-amber-500/15 text-amber-400 border-amber-400/40",
    emerald: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
    red: "bg-red-500/15 text-red-400 border-red-400/40",
  };

  const renderIcon = (icon?: LucideIcon | React.ReactNode, customColorClass?: string, sizeClass: string = "w-5 h-5") => {
    if (!icon) return null;
    if (typeof icon === "function" || (typeof icon === "object" && "render" in (icon as any))) {
      const IconComp = icon as LucideIcon;
      return <IconComp className={`${sizeClass} shrink-0 ${customColorClass || ""}`} />;
    }
    return <span className={`shrink-0 ${customColorClass || ""}`}>{icon}</span>;
  };

  const hoverTextColorMap: Record<string, string> = {
    cyan: "group-hover:text-cyan-400",
    purple: "group-hover:text-purple-400",
    amber: "group-hover:text-amber-400",
    emerald: "group-hover:text-emerald-400",
  };

  const visibleItems = items.filter((item) => !item.hidden);

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-fadeIn"
        />
      )}

      {/* Main Sidebar Aside */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 z-50 w-72 ${themeBgMap[theme]} backdrop-blur-xl border-r ${themeBorderMap[theme]} flex flex-col justify-between transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${className}`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-gray-800/80 flex items-center justify-between">
            <Link href={brand.href || "/"} className="flex items-center gap-3 group">
              {brand.icon && (
                <div
                  className={`relative flex items-center justify-center w-10 h-10 rounded-xl p-[1px] ${
                    brand.accentColor === "amber" || theme === "amber"
                      ? "bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-[0_0_20px_rgba(251,191,36,0.4)]"
                      : brand.accentColor === "purple" || theme === "purple"
                      ? "bg-gradient-to-br from-purple-400 to-purple-600 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                      : "bg-gradient-to-br from-cyan-500 to-purple-600 shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                  }`}
                >
                  <div className="w-full h-full bg-[#080c14] rounded-[11px] flex items-center justify-center">
                    {renderIcon(brand.icon, iconColorStyles[brand.accentColor || theme], "w-5 h-5")}
                  </div>
                </div>
              )}
              <div>
                <span className="font-mono text-base font-bold tracking-tight text-white block">
                  {brand.title}
                </span>
                {brand.subtitle && (
                  <span className="text-xs font-mono text-gray-400 tracking-tight block mt-0.5">
                    {brand.subtitle}
                  </span>
                )}
              </div>
            </Link>
            <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items List */}
          <nav className="px-3.5 py-5 space-y-2 font-mono text-sm">
            {visibleItems.map((item) => {
              const isActive = activeId === item.id;
              const accent = item.accentColor || theme;
              const iconColor = item.accentColor ? iconColorStyles[item.accentColor] : iconColorStyles[theme];

              const content = (
                <>
                  <div className="flex items-center gap-3.5 truncate">
                    {renderIcon(item.icon, isActive ? iconColorStyles[accent] : iconColor, "w-5 h-5")}
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold border shrink-0 ${
                        item.badgeColor
                          ? badgeColorStyles[item.badgeColor]
                          : badgeColorStyles[accent]
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              );

              const activeClass = isActive
                ? `border font-bold ${activeColorStyles[accent]}`
                : "text-gray-300 hover:text-white hover:bg-gray-800/60 border border-transparent";

              const baseClass = `w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all text-left ${activeClass}`;

              if (item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      if (item.onClick) item.onClick();
                      if (onSelectId) onSelectId(item.id);
                      onClose();
                    }}
                    className={baseClass}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    if (onSelectId) onSelectId(item.id);
                    onClose();
                  }}
                  className={baseClass}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Account & Popup Menu */}
        {user && (
          <div className="p-4 border-t border-gray-800/80 relative" ref={menuRef}>
            {/* User Popup Modal */}
            {userMenuOpen && (
              <div
                className={`absolute bottom-20 left-4 right-4 bg-[#0d1526] border ${
                  user.badgeColor ? themeBorderMap[user.badgeColor] : themeBorderMap[theme]
                } rounded-2xl p-2 shadow-[0_0_35px_rgba(0,0,0,0.9)] z-50 space-y-1 font-mono text-xs animate-fadeIn`}
              >
                {/* User Header in Popup */}
                <div className="px-3 py-2 border-b border-gray-800">
                  <p className="font-bold text-white truncate">{user.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                </div>

                {/* Menu Items */}
                {user.menuItems?.map((m, idx) => {
                  const variantStyles = {
                    default: "text-gray-200 hover:text-white hover:bg-gray-800/60",
                    amber: "text-amber-400 font-bold hover:bg-amber-500/15",
                    purple: "text-purple-400 font-bold hover:bg-purple-500/15",
                    cyan: "text-cyan-400 font-bold hover:bg-cyan-500/15",
                    danger: "text-red-400 font-bold hover:bg-red-500/15",
                  };

                  const btnClass = `w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-colors ${
                    variantStyles[m.variant || "default"]
                  }`;

                  const element = m.href ? (
                    <Link
                      key={idx}
                      href={m.href}
                      onClick={() => {
                        setUserMenuOpen(false);
                        if (m.onClick) m.onClick();
                      }}
                      className={btnClass}
                    >
                      {renderIcon(m.icon)}
                      <span className="truncate">{m.label}</span>
                    </Link>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => {
                        setUserMenuOpen(false);
                        if (m.onClick) m.onClick();
                      }}
                      className={btnClass}
                    >
                      {renderIcon(m.icon)}
                      <span className="truncate">{m.label}</span>
                    </button>
                  );

                  return (
                    <React.Fragment key={idx}>
                      {element}
                      {m.dividerAfter && <div className="border-t border-gray-800 my-1" />}
                    </React.Fragment>
                  );
                })}

                {/* Sign Out Button */}
                {user.onSignOut && (
                  <>
                    {user.menuItems && user.menuItems.length > 0 && (
                      <div className="border-t border-gray-800 my-1" />
                    )}
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        user.onSignOut?.();
                      }}
                      disabled={user.isSigningOut}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/15 font-bold transition-colors text-left disabled:opacity-50"
                    >
                      <LogOut className="w-4 h-4" />
                      {user.isSigningOut ? "Signing Out..." : "Sign Out"}
                    </button>
                  </>
                )}
              </div>
            )}

            {/* User Account Trigger Button */}
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className={`w-full bg-[#080c14] hover:bg-[#0c1220] border ${themeBorderMap[theme]} hover:border-gray-600 p-3 rounded-2xl flex items-center transition-all group`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* User Avatar */}
                <div
                  className={`w-9 h-9 rounded-xl font-bold font-mono text-sm flex items-center justify-center shrink-0 ${
                    theme === "amber"
                      ? "bg-gradient-to-tr from-amber-400 to-amber-600 text-black shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                      : theme === "purple"
                      ? "bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                      : "bg-gradient-to-tr from-cyan-400 to-purple-600 text-black"
                  }`}
                >
                  {user.avatar || (user.name ? user.name.charAt(0).toUpperCase() : "U")}
                </div>

                {/* User Info */}
                <div className="min-w-0 text-left flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className={`font-mono text-sm font-bold text-white truncate ${hoverTextColorMap[theme]} transition-colors`}>
                      {user.name}
                    </span>
                    {user.badge && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border shrink-0 ${
                          user.badgeColor
                            ? badgeColorStyles[user.badgeColor]
                            : badgeColorStyles[theme]
                        }`}
                      >
                        {user.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-gray-400 block truncate mt-0.5">
                    {user.email}
                  </span>
                </div>
              </div>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
