"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function FAQ() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Who can join Cloud Neon Club?",
      a: "Cloud Neon Club is open to all students in the MCA department. Whether you're a fresher or a final-year student, everyone is welcome to be part of our community!",
    },
    {
      q: "Is this only a tech club?",
      a: "Not at all! While we do host technical events like hackathons and workshops, we also organize cultural nights, sports tournaments, alumni sessions, and fun activities. We're the all-in-one club for the MCA department.",
    },
    {
      q: "Do I need to pay any membership fee?",
      a: "Membership is free for all MCA students. Some special events may have a nominal registration fee to cover logistics, but most activities are open and free.",
    },
    {
      q: "How are events organized?",
      a: "Our Event Coordinators (Pasupati & Aejaz) plan events in collaboration with the entire executive council. Ideas can come from any member — we love hearing from the community!",
    },
    {
      q: "Can I volunteer or take on a role in the club?",
      a: "Absolutely! We recruit volunteers and junior coordinators every semester. Reach out to any executive member or fill out our membership form to express interest.",
    },
    {
      q: "How can I stay updated about upcoming events?",
      a: "Follow our social media pages, check our website regularly, and join our WhatsApp/Telegram groups. Your class representatives will also share event announcements.",
    },
  ];

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-24 relative bg-slate-100/60 dark:bg-[#080c14] border-t border-slate-200 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md glass-panel text-cyan-600 dark:text-neon-cyan text-xs font-mono">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>GOT QUESTIONS?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-slate-900 dark:text-white">
            Frequently Asked{" "}
            <span className="text-shimmer">
              Questions
            </span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4 stagger-children">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`fade-in-up gradient-border overflow-hidden transition-all duration-300 ${
                  isOpen ? "shadow-md dark:shadow-[0_0_20px_rgba(0,243,255,0.1)]" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors gap-4"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        isOpen
                          ? "bg-cyan-500/20 text-cyan-600 dark:text-neon-cyan"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-gray-400"
                      } transition-colors`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-cyan-600 dark:text-neon-cyan" : "text-slate-400 dark:text-gray-400"
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6 text-sm text-slate-600 dark:text-gray-300 font-sans leading-relaxed border-t border-slate-200 dark:border-gray-800/50 pt-4 pl-[3.75rem]">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
