"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { hasRole } from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import FacultyPendingApprovalView from "./FacultyPendingApprovalView";
import {
  FileCheck,
  BookOpen,
  Users,
  LogOut,
  ShieldAlert,
  ArrowRight,
  Lock,
} from "lucide-react";

export default function FacultyDashboardView() {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
        <p className="font-mono text-purple-400 text-sm animate-pulse">Loading Faculty Mentor Portal...</p>
      </div>
    );
  }

  if (!session || !session.user) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-purple-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center mx-auto mb-4 text-purple-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-gray-400 text-sm mb-6">
            Please sign in with a Faculty Advisor account to access the Faculty Portal.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          >
            Sign In to Account
          </Link>
        </div>
      </div>
    );
  }

  const user = session.user as any;
  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : ["student"];
  const isFaculty = hasRole(userRoles, "faculty");
  const isSuperAdmin = hasRole(userRoles, "super_admin");
  const isApproved = user?.isApproved !== false;

  // Gatekeeper: Render dedicated status view for unapproved faculty members
  if (isFaculty && !isApproved && !isSuperAdmin) {
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/status")) {
      router.push("/status/pending-verification");
    }
    return <FacultyPendingApprovalView user={user} onRefresh={() => router.refresh()} />;
  }

  if (!isFaculty && !isSuperAdmin) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-amber-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Faculty Access Required</h2>
          <p className="text-gray-400 text-sm mb-6">
            Your account does not have Faculty Advisor privileges assigned.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all"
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
        <div className="bg-gradient-to-r from-[#180e29] via-[#201036] to-[#281245] border border-purple-500/30 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_40px_rgba(168,85,247,0.1)] relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-2xl sm:text-3xl shadow-[0_0_25px_rgba(168,85,247,0.4)]">
                🏛️
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-3xl font-mono font-extrabold text-white">
                    Faculty Advisor Portal
                  </h1>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/20 text-purple-400 border border-purple-400/30">
                    Faculty Mentor
                  </span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Welcome, Prof. <span className="text-purple-400 font-semibold">{user.name}</span>! Manage MCA Cloud Neon Club approvals and mentorship.
                </p>
              </div>
            </div>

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

        {/* Faculty Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <FileCheck className="w-6 h-6 text-purple-400" />
              <h3 className="font-mono text-base font-bold text-white">Pending Workshop Approvals</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Review and approve upcoming student workshop requests and Cloud Neon lab budgets.
            </p>
            <span className="text-xs font-mono text-purple-400 flex items-center gap-1 font-bold">
              Review 3 Requests <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="w-6 h-6 text-cyan-400" />
              <h3 className="font-mono text-base font-bold text-white">Project Evaluations</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Evaluate MCA cloud computing project submissions and award club certifications.
            </p>
            <span className="text-xs font-mono text-cyan-400 flex items-center gap-1 font-bold">
              Evaluate Submissions <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-6 h-6 text-emerald-400" />
              <h3 className="font-mono text-base font-bold text-white">Student Roster</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              View active student members registered across MCA 1st and 2nd year batches.
            </p>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
              View Members <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
