"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Domains from "@/components/Domains";
import Events from "@/components/Events";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";
import About from "@/components/About";

export default function Home() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans transition-colors duration-300">
      {/* Header */}
      <Navbar onOpenJoinModal={() => setIsJoinModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenJoinModal={() => setIsJoinModalOpen(true)} />

        {/* About / Mission */}
        <About />

        {/* Activity Domains */}
        <Domains />

        {/* Events & Activities */}
        <Events />

        {/* Executive Council */}
        <Team />

        {/* FAQ */}
        <FAQ />

        {/* Join CTA Banner */}
        <section className="py-24 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 dark:from-[#080c14] dark:via-[#060910] dark:to-[#05080f] border-t border-slate-200 dark:border-gray-900 relative overflow-hidden transition-colors duration-300">
          <div className="glow-orb w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-slate-900 dark:text-white">
              Ready to be part of{" "}
              <span className="text-shimmer">
                something amazing?
              </span>
            </h2>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
              Join Cloud Neon Club and make your MCA journey unforgettable. Events, friendships, skills, memories — it all starts here.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setIsJoinModalOpen(true)}
                className="group px-8 py-4 rounded-2xl font-mono text-sm font-bold text-slate-950 bg-gradient-to-r from-neon-cyan via-cyan-400 to-purple-400 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,243,255,0.6)] inline-flex items-center gap-2"
              >
                ✨ JOIN CLOUD NEON CLUB
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Membership Form Modal */}
      <JoinModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} />
    </div>
  );
}
