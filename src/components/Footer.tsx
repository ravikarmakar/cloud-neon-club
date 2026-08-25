"use client";

import { Cloud, Heart, Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-[#05080f] border-t border-slate-200 dark:border-gray-900 pt-16 pb-12 font-mono text-xs text-slate-600 dark:text-gray-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200 dark:border-gray-800/80">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-white dark:bg-[#080c14] rounded-[7px] flex items-center justify-center transition-colors">
                  <Cloud className="w-4 h-4 text-cyan-600 dark:text-neon-cyan" />
                </div>
              </div>
              <span className="font-mono text-base font-bold text-slate-900 dark:text-white tracking-tight">
                CLOUD <span className="text-cyan-600 dark:text-neon-cyan">NEON</span> CLUB
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-gray-400 font-sans max-w-sm leading-relaxed">
              The official MCA department club. We bring together students through events, workshops, cultural programs, sports, and everything in between. Cloud Neon Club — where innovation meets community.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-gray-400 hover:text-pink-600 dark:hover:text-neon-pink hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-transparent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:cloudneon@mca.edu"
                className="p-2 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-neon-cyan hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-transparent transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors">
                  /about
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors">
                  /domains
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors">
                  /events
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors">
                  /team
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors">
                  /faq
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-3">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-wider uppercase">Contact & Campus</h4>
            <div className="space-y-2 font-sans text-xs text-slate-600 dark:text-gray-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-600 dark:text-neon-cyan shrink-0" />
                MCA Department, Main Campus
              </p>
              <p>✉️ cloudneon@mca.edu</p>
              <p>📱 WhatsApp Group: Cloud Neon MCA</p>
              <p className="pt-2 text-[10px] text-slate-500 dark:text-gray-500 font-mono">
                Official student club under MCA Department
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-gray-500">
          <p>© 2026 Cloud Neon Club — MCA Department. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-pink-500 fill-pink-500 animate-pulse" /> by Cloud Neon IT Team
          </p>
        </div>
      </div>
    </footer>
  );
}
