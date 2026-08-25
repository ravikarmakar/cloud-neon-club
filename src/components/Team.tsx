"use client";

import { Users, Crown, Wallet, BookOpen, PartyPopper, Monitor } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Team() {
  const sectionRef = useScrollReveal<HTMLElement>();

  const team = [
    {
      name: "Abhishek",
      role: "PRESIDENT",
      desc: "Leads the club vision, drives initiatives, and represents Cloud Neon at the department level.",
      icon: Crown,
      avatar: "👑",
      gradient: "from-yellow-400 to-amber-600",
      glow: "shadow-md hover:shadow-xl dark:shadow-[0_0_30px_rgba(251,191,36,0.3)]",
      accent: "text-amber-600 dark:text-amber-400",
      borderColor: "border-amber-500/30",
      featured: true,
    },
    {
      name: "Sahana",
      role: "TREASURER",
      desc: "Manages club finances, event budgets, and sponsorship funds with transparency.",
      icon: Wallet,
      avatar: "💰",
      gradient: "from-emerald-400 to-teal-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(16,185,129,0.2)]",
      accent: "text-emerald-600 dark:text-neon-emerald",
      borderColor: "border-emerald-500/30",
    },
    {
      name: "Ravi",
      role: "SECRETARY",
      desc: "Handles official communications, meeting minutes, and coordinates between teams.",
      icon: BookOpen,
      avatar: "📋",
      gradient: "from-cyan-400 to-blue-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(0,243,255,0.2)]",
      accent: "text-cyan-600 dark:text-neon-cyan",
      borderColor: "border-cyan-500/30",
    },
    {
      name: "Pasupati",
      role: "EVENT COORDINATOR",
      desc: "Plans and executes all club events, workshops, and cultural activities.",
      icon: PartyPopper,
      avatar: "🎉",
      gradient: "from-purple-400 to-indigo-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
      accent: "text-purple-600 dark:text-neon-purple",
      borderColor: "border-purple-500/30",
    },
    {
      name: "Aejaz",
      role: "EVENT COORDINATOR",
      desc: "Co-leads event management — from ideation to flawless execution.",
      icon: PartyPopper,
      avatar: "🎯",
      gradient: "from-pink-400 to-rose-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(255,0,127,0.2)]",
      accent: "text-pink-600 dark:text-neon-pink",
      borderColor: "border-pink-500/30",
    },
    {
      name: "Manoj",
      role: "IT COORDINATOR",
      desc: "Oversees the club's tech stack, website, and digital infrastructure.",
      icon: Monitor,
      avatar: "💻",
      gradient: "from-blue-400 to-cyan-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
      accent: "text-blue-600 dark:text-blue-400",
      borderColor: "border-blue-500/30",
    },
    {
      name: "Rohith",
      role: "IT COORDINATOR",
      desc: "Manages tech operations, social media presence, and digital content.",
      icon: Monitor,
      avatar: "🖥️",
      gradient: "from-violet-400 to-purple-600",
      glow: "shadow-sm hover:shadow-lg dark:shadow-[0_0_20px_rgba(139,92,246,0.2)]",
      accent: "text-violet-600 dark:text-violet-400",
      borderColor: "border-violet-500/30",
    },
  ];

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-24 relative bg-slate-50 dark:bg-[#060910] transition-colors duration-300"
    >
      {/* Background orb */}
      <div className="glow-orb w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-500/5 top-20 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md glass-panel text-emerald-600 dark:text-neon-emerald text-xs font-mono">
            <Users className="w-3.5 h-3.5" />
            <span>THE PEOPLE BEHIND THE MAGIC</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-slate-900 dark:text-white">
            Our{" "}
            <span className="text-shimmer">
              Executive Council
            </span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-sm">
            The passionate MCA students who make Cloud Neon Club extraordinary. Each person brings unique skills and energy to our community.
          </p>
        </div>

        {/* President - Featured Card */}
        <div className="mb-10 stagger-children">
          <div className="fade-in-up max-w-2xl mx-auto">
            <div className={`gradient-border card-shine p-8 text-center space-y-4 hover:-translate-y-2 transition-all duration-500 group ${team[0].glow}`}>
              <div className="avatar-ring w-24 h-24 mx-auto flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-white dark:bg-[#080c14] flex items-center justify-center text-5xl transition-colors">
                  {team[0].avatar}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                  {team[0].name}
                </h3>
                <div className={`inline-flex items-center gap-2 px-3 py-1 mt-2 rounded-full text-[11px] font-mono font-bold tracking-widest bg-amber-500/10 border border-amber-500/30 ${team[0].accent}`}>
                  <Crown className="w-3 h-3" />
                  {team[0].role}
                </div>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-3 font-sans max-w-md mx-auto">{team[0].desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {team.slice(1).map((member, index) => {
            const Icon = member.icon;
            return (
              <div
                key={index}
                className={`fade-in-up gradient-border card-shine p-6 text-center space-y-4 hover:-translate-y-2 transition-all duration-500 group ${member.glow}`}
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-3xl border border-slate-200 dark:border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {member.avatar}
                </div>

                <div>
                  <h3 className="font-mono text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-neon-cyan transition-colors">
                    {member.name}
                  </h3>
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 mt-2 rounded-full text-[10px] font-mono font-bold tracking-wider ${member.accent} bg-slate-100 dark:bg-white/5 border ${member.borderColor}`}>
                    <Icon className="w-3 h-3" />
                    {member.role}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-gray-400 mt-2 font-sans">{member.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
