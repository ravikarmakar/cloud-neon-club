"use client";

import { useState } from "react";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import Hero from "@/modules/landing/components/Hero";
import About from "@/modules/landing/components/About";
import Domains from "@/modules/landing/components/Domains";
import Events from "@/modules/landing/components/Events";
import Team from "@/modules/landing/components/Team";
import FAQ from "@/modules/landing/components/FAQ";
import JoinModal from "@/modules/landing/components/JoinModal";

export default function Home() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col font-sans max-w-full overflow-x-hidden">
      {/* Header */}
      <Navbar onOpenJoinModal={() => setIsJoinModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-grow max-w-full overflow-x-hidden">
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
        <section className="py-24 bg-gradient-to-b from-[#080c14] to-[#05080f] relative overflow-hidden">
          <div className="glow-orb w-[500px] h-[500px] bg-cyan-500/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-white">
              Ready to be part of{" "}
              <span className="text-shimmer">
                something amazing?
              </span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
              Join Cloud Neon Club and make your MCA journey unforgettable. Events, friendships, skills, memories — it all starts here.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setIsJoinModalOpen(true)}
                className="group px-8 py-4 rounded-2xl font-mono text-sm font-bold text-black bg-gradient-to-r from-neon-cyan via-cyan-400 to-purple-400 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,243,255,0.6)] inline-flex items-center gap-2"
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
