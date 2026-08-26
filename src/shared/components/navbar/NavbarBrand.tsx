"use client";

import Link from "next/link";
import { Cloud } from "lucide-react";

interface NavbarBrandProps {
  href?: string;
  onClick?: () => void;
}

export default function NavbarBrand({ href = "/", onClick }: NavbarBrandProps) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-3 group">
      <div className="w-9 h-9 rounded-xl bg-[#090e1c] border border-cyan-500/30 flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(0,243,255,0.3)] transition-all">
        <Cloud className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
      </div>
      <div className="flex flex-col">
        <span className="font-mono text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
          CLOUD <span className="text-cyan-400">NEON</span>
        </span>
        <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase -mt-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          MCA Club
        </span>
      </div>
    </Link>
  );
}
