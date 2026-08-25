"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Users, Calendar, Trophy } from "lucide-react";
import FloatingParticles from "./FloatingParticles";

interface HeroProps {
  onOpenJoinModal: () => void;
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let current = 0;
          const step = Math.ceil(target / 50);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(current);
            }
          }, 30);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-mono text-3xl sm:text-4xl font-extrabold counter-animate">
      {count}{suffix}
    </div>
  );
}

export default function Hero({ onOpenJoinModal }: HeroProps) {
  const [typedText, setTypedText] = useState("");
  const fullText = "Cloud Neon Club — MCA Department";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neon-grid pt-24 pb-16 transition-colors duration-300">
      {/* Background effects */}
      <FloatingParticles count={25} />
      <div className="glow-orb w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/8 top-1/4 left-1/2 -translate-x-1/2" />
      <div className="glow-orb w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-500/8 top-1/3 right-10" style={{ animationDelay: "3s" }} />
      <div className="glow-orb w-[300px] h-[300px] bg-pink-500/10 dark:bg-pink-500/5 bottom-10 left-10" style={{ animationDelay: "6s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-5xl mx-auto space-y-8">
          {/* Typed terminal line */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-600 dark:text-neon-cyan text-xs font-mono tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-neon-cyan animate-ping" />
            <span className="typewriter-cursor">{typedText}</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-mono font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Where{" "}
            <span className="text-shimmer">
              Innovation
            </span>{" "}
            Meets{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 dark:from-neon-purple dark:via-neon-pink dark:to-neon-cyan bg-clip-text text-transparent">
              Community
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-300 max-w-2xl mx-auto font-sans leading-relaxed">
            The official MCA department club that brings together future tech leaders.
            We host events, workshops, hackathons, and cultural gatherings — not just tech, but everything that makes MCA unforgettable.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenJoinModal}
              className="group w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-mono text-sm font-bold text-slate-950 bg-gradient-to-r from-neon-cyan via-cyan-400 to-purple-400 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,243,255,0.5)] active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950 group-hover:rotate-12 transition-transform" />
              JOIN THE CLUB
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#events"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-mono text-sm font-semibold text-slate-800 dark:text-white glass-panel-interactive"
            >
              <Calendar className="w-4 h-4 text-cyan-600 dark:text-neon-cyan" />
              VIEW OUR EVENTS
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-8 border-t border-slate-200 dark:border-gray-800/80">
          <div className="glass-panel p-5 rounded-2xl text-center space-y-1 card-shine">
            <div className="text-cyan-600 dark:text-neon-cyan">
              <AnimatedCounter target={50} suffix="+" />
            </div>
            <div className="text-xs text-slate-500 dark:text-gray-400 uppercase tracking-wider font-mono flex items-center justify-center gap-1">
              <Users className="w-3 h-3" /> Active Members
            </div>
          </div>
          <div className="glass-panel p-5 rounded-2xl text-center space-y-1 card-shine">
            <div className="text-purple-600 dark:text-neon-purple">
              <AnimatedCounter target={15} suffix="+" />
            </div>
            <div className="text-xs text-slate-500 dark:text-gray-400 uppercase tracking-wider font-mono flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3" /> Events Hosted
            </div>
          </div>
          <div className="glass-panel p-5 rounded-2xl text-center space-y-1 card-shine">
            <div className="text-pink-600 dark:text-neon-pink">
              <AnimatedCounter target={7} suffix="" />
            </div>
            <div className="text-xs text-slate-500 dark:text-gray-400 uppercase tracking-wider font-mono flex items-center justify-center gap-1">
              <Trophy className="w-3 h-3" /> Core Leaders
            </div>
          </div>
          <div className="glass-panel p-5 rounded-2xl text-center space-y-1 card-shine">
            <div className="text-emerald-600 dark:text-neon-emerald">
              <AnimatedCounter target={2} suffix="" />
            </div>
            <div className="text-xs text-slate-500 dark:text-gray-400 uppercase tracking-wider font-mono flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" /> Years Running
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
