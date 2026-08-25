"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  hasRole,
  formatRoleName,
  getRoleBadgeStyle,
  getRoleDashboardPath,
  getRoleDescription,
} from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import {
  ShieldCheck,
  Mail,
  IdCard,
  LogOut,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";

export default function MainDashboardView() {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    router.push("/auth/signin");
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(0,243,255,0.4)]" />
        <p className="font-mono text-cyan-400 text-sm animate-pulse">Loading Cloud Neon Profile...</p>
      </div>
    );
  }

  if (!session || !session.user) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none absolute" />
        <div className="bg-[#0b1220] border border-cyan-500/30 rounded-3xl p-8 max-w-md text-center shadow-[0_0_40px_rgba(0,243,255,0.1)] relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-gray-400 text-sm mb-6">
            You must be logged in to view your Cloud Neon Club member dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/auth/signin"
              className="flex-1 py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2"
            >
              Sign In Now
            </Link>
            <Link
              href="/auth/signup"
              className="flex-1 py-3 px-4 rounded-xl font-mono text-xs font-bold text-white bg-gray-800 hover:bg-gray-700 transition-all border border-gray-700 flex items-center justify-center gap-2"
            >
              Register Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const user = session.user as any;
  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : ["student"];

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col font-sans relative overflow-hidden">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {/* Profile Banner */}
        <div className="bg-gradient-to-r from-[#0b1324] via-[#0e172e] to-[#121935] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_40px_rgba(0,243,255,0.1)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cyan-400 via-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black text-2xl sm:text-3xl shadow-[0_0_25px_rgba(0,243,255,0.4)]">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-3xl font-mono font-extrabold text-white">
                    {user.name}
                  </h1>
                  {/* Dynamic Role Badges */}
                  {userRoles.map((roleSlug) => {
                    const style = getRoleBadgeStyle(roleSlug);
                    return (
                      <span
                        key={roleSlug}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold ${style.bg} ${style.text} border ${style.border}`}
                      >
                        <Sparkles className="w-3 h-3" />
                        {formatRoleName(roleSlug)}
                      </span>
                    );
                  })}
                </div>
                <p className="text-gray-300 text-xs sm:text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4 text-cyan-400/70" />
                  {user.email}
                </p>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              disabled={signOutMutation.isPending}
              className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 transition-all flex items-center gap-2 self-stretch sm:self-auto justify-center disabled:opacity-50"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Dedicated Dashboard Quick Nav Section */}
        <div className="mb-8">
          <h2 className="text-lg font-mono font-bold text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            Your Assigned Role Portals
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userRoles.map((roleSlug) => {
              const path = getRoleDashboardPath(roleSlug);
              const style = getRoleBadgeStyle(roleSlug);
              const roleTitle = formatRoleName(roleSlug);
              const description = getRoleDescription(roleSlug);

              return (
                <Link
                  key={roleSlug}
                  href={path}
                  className={`group bg-[#0b1220] border ${style.border} rounded-3xl p-6 transition-all shadow-lg hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] flex flex-col justify-between`}
                >
                  <div>
                    <div className={`w-12 h-12 rounded-2xl ${style.bg} border ${style.border} flex items-center justify-center ${style.text} mb-4 group-hover:scale-110 transition-transform`}>
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className={`text-xl font-mono font-bold text-white mb-1 group-hover:${style.text} transition-colors`}>
                      {roleTitle} Portal →
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      {description}
                    </p>
                  </div>
                  <div className={`mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs ${style.text} font-bold`}>
                    <span>Enter {roleTitle} Console</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Account Details Card */}
        <div className="bg-[#0b1220] border border-cyan-500/20 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-base font-mono font-bold text-white flex items-center gap-2">
              <IdCard className="w-5 h-5 text-cyan-400" />
              Member Account Info
            </h3>
            <Link
              href="/profile"
              className="px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 transition-all flex items-center gap-1.5"
            >
              Edit Profile Details →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
              <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Registration ID</span>
              <span className="font-semibold text-white">{user.registrationId || "MCA-2026-MEMBER"}</span>
            </div>
            <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
              <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Course / Dept</span>
              <span className="font-semibold text-white">{user.department || "Master of Computer Applications"}</span>
            </div>
            <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
              <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Semester</span>
              <span className="font-semibold text-cyan-400 font-mono">{user.semester || "Sem-1"}</span>
            </div>
            <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
              <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Status</span>
              <span className="font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated
              </span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
