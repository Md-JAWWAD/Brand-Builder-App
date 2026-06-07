import React from "react";
import { Sparkles } from "lucide-react";

export default function BrandHeader() {
  return (
    <header className="border-b border-zinc-850 bg-zinc-950/70 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-md shadow-amber-500/10">
              <Sparkles className="h-5 w-5 text-black" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl text-white tracking-tight uppercase italic">
                Brand Builder
              </span>
              <span className="hidden sm:inline-block ml-3 px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase bg-amber-500/10 text-amber-400 rounded border border-amber-500/20">
                Studio
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-300">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span>Model: Nano-Banana v2.4</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

