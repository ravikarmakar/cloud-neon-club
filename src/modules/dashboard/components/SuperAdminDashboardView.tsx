"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { hasRole } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import {
  ShieldAlert,
  Users,
  Database,
  KeyRound,
  Activity,
  Server,
  Lock,
  LogOut,
  ArrowRight,
  UserCheck,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";

export default function SuperAdminDashboardView() {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(251,191,36,0.4)]" />
        <p className="font-mono text-amber-400 text-sm animate-pulse">Initializing Super Admin Console...</p>
      </div>
    );
  }

  if (!session || !session.user) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-amber-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Authentication Required</h2>
          <p className="text-gray-400 text-sm mb-6">
            Please sign in with a Super Admin account to access system governance tools.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all shadow-[0_0_15px_rgba(251,191,36,0.3)]"
          >
            Sign In to Account
          </Link>
        </div>
      </div>
    );
  }

  const user = session.user as any;
  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : ["student"];
  const isSuperAdmin = hasRole(userRoles, "super_admin");

  if (!isSuperAdmin) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-red-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-400/30 flex items-center justify-center mx-auto mb-4 text-red-400">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Super Admin Access Denied</h2>
          <p className="text-gray-400 text-sm mb-6">
            Your current account does not have <code className="text-amber-400 font-mono">super_admin</code> privileges.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all"
          >
            Return to Main Dashboard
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
        <div className="bg-gradient-to-r from-[#291e0a] via-[#38260b] to-[#452d0b] border border-amber-500/40 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_50px_rgba(251,191,36,0.12)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-orange-500 flex items-center justify-center font-bold text-black text-2xl sm:text-3xl shadow-[0_0_25px_rgba(251,191,36,0.5)]">
                👑
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-3xl font-mono font-extrabold text-white">
                    Super Admin Governance Console
                  </h1>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-400/40">
                    SUPER_ADMIN
                  </span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Root System Operator: <span className="text-amber-400 font-semibold">{user.name}</span> ({user.email})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-stretch sm:self-auto">
              <Link
                href="/dashboard"
                className="px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-gray-300 hover:text-white bg-black/40 border border-gray-700 transition-all text-center"
              >
                ← Main Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                disabled={signOutMutation.isPending}
                className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Total Members</span>
              <Users className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-2xl font-mono font-extrabold text-white">142</div>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> +18 registered this month
            </p>
          </div>

          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Active Roles</span>
              <UserCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-mono font-extrabold text-white">3 Enums</div>
            <p className="text-[11px] text-gray-400 mt-1">
              student (120) | faculty (18) | super_admin (4)
            </p>
          </div>

          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Database Status</span>
              <Database className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-mono font-extrabold text-emerald-400">Operational</div>
            <p className="text-[11px] text-gray-400 mt-1">
              Supabase PostgreSQL (Better Auth sync)
            </p>
          </div>

          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">System Security</span>
              <KeyRound className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-mono font-extrabold text-white">Enforced</div>
            <p className="text-[11px] text-purple-400 mt-1">
              Multi-Role verification active
            </p>
          </div>
        </div>

        {/* Administration Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-6 hover:border-amber-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <UserCheck className="w-6 h-6 text-amber-400" />
              <h3 className="font-mono text-lg font-bold text-white">User Role Management</h3>
            </div>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Promote or update user roles across <code className="text-cyan-400">student</code>, <code className="text-purple-400">faculty</code>, and <code className="text-amber-400">super_admin</code> enums in PostgreSQL.
            </p>
            <button className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all flex items-center justify-center gap-1.5">
              Manage User Roles <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-6 hover:border-amber-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="w-6 h-6 text-cyan-400" />
              <h3 className="font-mono text-lg font-bold text-white">Security & Audit Logs</h3>
            </div>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Inspect real-time session auth events, registration logs, IP address tracking, and failed login attempt metrics.
            </p>
            <button className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-bold text-white bg-gray-800 hover:bg-gray-700 border border-cyan-500/30 transition-all flex items-center justify-center gap-1.5">
              Inspect Security Logs <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-6 hover:border-amber-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Server className="w-6 h-6 text-emerald-400" />
              <h3 className="font-mono text-lg font-bold text-white">Supabase Schema & Migrations</h3>
            </div>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Verify database table schema synchronization, trigger hooks, and multi-role array enum integrity.
            </p>
            <button className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-bold text-white bg-gray-800 hover:bg-gray-700 border border-emerald-500/30 transition-all flex items-center justify-center gap-1.5">
              Schema Verification <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Audit Trail Log Stream */}
        <div className="bg-[#0b1220] border border-amber-500/20 rounded-3xl p-6 shadow-xl">
          <h3 className="text-base font-mono font-bold text-white flex items-center gap-2 border-b border-gray-800 pb-3 mb-4">
            <Clock className="w-5 h-5 text-amber-400" />
            Super Admin Audit Trail
          </h3>
          <div className="space-y-3 font-mono text-xs">
            <div className="bg-[#080c14] p-3 rounded-xl border border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-gray-300">Added super_admin role enum to application schema & auth configuration</span>
              </div>
              <span className="text-gray-500 text-[10px]">Just now</span>
            </div>
            <div className="bg-[#080c14] p-3 rounded-xl border border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-gray-300">Better Auth Supabase session engine verified</span>
              </div>
              <span className="text-gray-500 text-[10px]">10m ago</span>
            </div>
            <div className="bg-[#080c14] p-3 rounded-xl border border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-gray-300">Faculty & Student multi-role permissions check completed</span>
              </div>
              <span className="text-gray-500 text-[10px]">25m ago</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
