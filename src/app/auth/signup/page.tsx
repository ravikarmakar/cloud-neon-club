"use client";

import SignUpCard from "@/modules/auth/components/SignUpCard";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      {/* Background glow ORBs */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Auth Card */}
      <SignUpCard />
    </div>
  );
}
