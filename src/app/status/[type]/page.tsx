"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import FacultyPendingApprovalView from "@/modules/dashboard/components/FacultyPendingApprovalView";
import { ShieldAlert, CheckCircle2, Lock, ArrowLeft } from "lucide-react";

interface StatusPageProps {
  params: Promise<{
    type: string;
  }>;
}

export default function StatusPage({ params }: StatusPageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { data: session, isLoading, refetch } = useAuthSession();

  const statusType = resolvedParams.type?.toLowerCase() || "pending-verification";
  const user = (session?.user as any) || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_25px_rgba(251,191,36,0.4)]" />
        <p className="font-mono text-amber-400 text-sm animate-pulse">Checking Account Status ({statusType})...</p>
      </div>
    );
  }

  // Handle Faculty Pending Approval Status
  if (statusType === "pending-verification" || statusType === "approval-pending" || statusType === "faculty-pending") {
    return <FacultyPendingApprovalView user={user} onRefresh={() => refetch()} />;
  }

  // Handle Account Verified Status
  if (statusType === "verified" || statusType === "approved") {
    return (
      <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b101d] border border-emerald-500/30 rounded-3xl p-8 max-w-md text-center shadow-[0_0_50px_rgba(16,185,129,0.15)] relative z-10 space-y-4 font-mono">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Account Verified!</h2>
          <p className="text-gray-300 text-xs leading-relaxed">
            Your account status is active and verified by the Super Administrator.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          >
            Go to Main Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Default Status Fallback
  return (
    <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
      <div className="bg-[#0b101d] border border-cyan-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10 space-y-4 font-mono">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto text-cyan-400">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white capitalize">Status: {statusType.replace(/-/g, " ")}</h2>
        <p className="text-gray-300 text-xs leading-relaxed">
          Account Status Code: <span className="text-cyan-400 font-bold">{statusType}</span>
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
