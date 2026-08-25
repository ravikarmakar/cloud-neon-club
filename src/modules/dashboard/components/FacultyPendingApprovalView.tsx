"use client";

import { Clock, RefreshCw, LogOut, ShieldAlert, Mail, Building, CheckCircle2 } from "lucide-react";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import { useRouter } from "next/navigation";

interface FacultyPendingApprovalViewProps {
  user: {
    name?: string;
    email?: string;
    department?: string;
    registrationId?: string;
  };
  onRefresh?: () => void;
}

export default function FacultyPendingApprovalView({ user, onRefresh }: FacultyPendingApprovalViewProps) {
  const router = useRouter();
  const signOutMutation = useSignOutMutation();

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    router.push("/auth/signin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center px-4 py-12 font-sans relative overflow-hidden selection:bg-purple-500 selection:text-white">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Glass Card */}
      <div className="bg-[#0b101d]/90 backdrop-blur-2xl border border-amber-500/30 rounded-3xl p-8 sm:p-12 max-w-xl text-center shadow-[0_0_60px_rgba(251,191,36,0.15)] relative z-10 space-y-6">
        
        {/* Animated Badge Icon */}
        <div className="relative inline-block">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-purple-500/20 to-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.25)]">
            <Clock className="w-10 h-10 animate-pulse" />
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
          </span>
        </div>

        {/* Verification Alert Banner Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/40 mb-4 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            ⏳ Account Under Approval Review
          </div>

          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white tracking-tight mb-3">
            Faculty Access Pending Verification
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            Welcome, <span className="text-amber-400 font-bold">{user.name || "Faculty Member"}</span>! Your Faculty Advisor account has been submitted and is awaiting official verification from the Super Administrator.
          </p>
        </div>

        {/* Account Details Box */}
        <div className="bg-[#06080e] border border-amber-500/20 rounded-2xl p-5 text-left font-mono text-xs space-y-3 text-gray-300">
          <div className="flex justify-between items-center border-b border-gray-800 pb-2.5">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              Registered Email:
            </span>
            <span className="text-white font-bold">{user.email}</span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-800 pb-2.5">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-purple-400" />
              Department:
            </span>
            <span className="text-purple-400 font-bold">{user.department || "Faculty of Computer Applications"}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-400 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              Approval Status:
            </span>
            <span className="text-amber-400 font-bold flex items-center gap-1.5 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              Pending 1-Click Verification
            </span>
          </div>
        </div>

        {/* Informational Guidance Alert */}
        <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono text-left leading-normal">
          💡 <span className="font-bold text-white">What happens next?</span> Once the Super Admin reviews and verifies your institution credentials, full portal access will be granted instantly.
        </div>

        {/* Actions Menu */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="w-full py-3 px-5 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Re-check Status
            </button>
          )}

          <button
            onClick={handleSignOut}
            disabled={signOutMutation.isPending}
            className="w-full py-3 px-5 rounded-xl font-mono text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
