"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { hasRole, formatRoleName, getRoleBadgeStyle } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import {
  ShieldAlert,
  Sparkles,
  Lock,
  LogOut,
  ArrowRight,
  Sliders,
  Users,
  CheckCircle2,
  FileText,
} from "lucide-react";

interface DynamicRoleDashboardViewProps {
  roleSlug: string;
}

export default function DynamicRoleDashboardView({ roleSlug }: DynamicRoleDashboardViewProps) {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  const formattedTitle = formatRoleName(roleSlug);
  const badgeStyle = getRoleBadgeStyle(roleSlug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(0,243,255,0.4)]" />
        <p className="font-mono text-cyan-400 text-sm animate-pulse">Loading {formattedTitle} Portal...</p>
      </div>
    );
  }

  if (!session || !session.user) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-cyan-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-gray-400 text-sm mb-6">
            Please sign in with a {formattedTitle} account to access this portal.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)]"
          >
            Sign In to Account
          </Link>
        </div>
      </div>
    );
  }

  const user = session.user as any;
  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : ["student"];
  const isAuthorized = hasRole(userRoles, roleSlug) || hasRole(userRoles, "super_admin");

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-amber-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">{formattedTitle} Access Required</h2>
          <p className="text-gray-400 text-sm mb-6">
            Your account does not have <code className="text-cyan-400 font-mono">{roleSlug}</code> privileges assigned.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all"
          >
            Go to Main Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    router.push("/auth/signin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0b1324] via-[#0e172e] to-[#121935] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_40px_rgba(0,243,255,0.1)] relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ${badgeStyle.bg} border ${badgeStyle.border} flex items-center justify-center font-bold ${badgeStyle.text} text-2xl sm:text-3xl shadow-lg`}>
                ⚡
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-3xl font-mono font-extrabold text-white">
                    {formattedTitle} Portal
                  </h1>
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${badgeStyle.bg} ${badgeStyle.text} border ${badgeStyle.border}`}>
                    DYNAMIC ROLE: {roleSlug.toUpperCase()}
                  </span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Welcome, <span className="text-cyan-400 font-semibold">{user.name}</span>! Accessing dynamic permissions and portal modules for {formattedTitle}.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-gray-300 hover:text-white bg-gray-800/80 border border-gray-700 transition-all"
              >
                ← Hub
              </Link>
              <button
                onClick={handleSignOut}
                disabled={signOutMutation.isPending}
                className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Role Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Sliders className="w-6 h-6 text-cyan-400" />
              <h3 className="font-mono text-base font-bold text-white">{formattedTitle} Tools</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Access dynamic controls and specialized workflows assigned to your role.
            </p>
            <span className="text-xs font-mono text-cyan-400 flex items-center gap-1 font-bold">
              Active Module <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-6 h-6 text-purple-400" />
              <h3 className="font-mono text-base font-bold text-white">Role Delegations</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Collaborate with team members holding matching dynamic permissions.
            </p>
            <span className="text-xs font-mono text-purple-400 flex items-center gap-1 font-bold">
              View Team <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-6 h-6 text-emerald-400" />
              <h3 className="font-mono text-base font-bold text-white">Activity Logs</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Track recent operations performed under the {formattedTitle} scope.
            </p>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
              View Activity <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
