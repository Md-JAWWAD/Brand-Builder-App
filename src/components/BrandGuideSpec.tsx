import React from "react";
import { Sliders, Sparkles, Check, CheckSquare, Layers, Tag } from "lucide-react";
import { BrandSetup } from "../types";

interface BrandGuideSpecProps {
  setup: BrandSetup;
  selectedSlogan: string;
  onSloganChange: (slogan: string) => void;
}

export default function BrandGuideSpec({ setup, selectedSlogan, onSloganChange }: BrandGuideSpecProps) {
  const { brandName, visualGuide, suggestedSlogans } = setup;

  // Simple helper to clean up hex colours or just extract if formatted as "#HEX: Name"
  const parseColor = (colStr: string) => {
    const hexRegex = /(#[0-9A-Fa-f]{6})/g;
    const match = colStr.match(hexRegex);
    const hex = match ? match[0] : "#333333";
    const name = colStr.replace(hex, "").replace(":", "").trim() || "Brand Color";
    return { hex, name };
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-5 border-b border-zinc-800">
        <div>
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
            Brand Visual Standard Active
          </span>
          <h2 className="font-display font-extrabold text-2xl text-zinc-100 uppercase italic tracking-tight mt-2.5">
            {brandName} Design Blueprint
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
          <CheckSquare className="h-4.5 w-4.5 text-emerald-400" />
          <span>Product Consistency Locked</span>
        </div>
      </div>

      {/* Grid of specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Form & Shape */}
        <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="h-4 w-4 text-amber-500" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] font-bold">
              1. Physical Form & Silhouette
            </h3>
          </div>
          <p className="text-sm text-zinc-350 leading-relaxed font-sans">
            {visualGuide.productFormAndShape}
          </p>
        </div>

        {/* Materials, Texture & Finish */}
        <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850">
          <div className="flex items-center gap-2 mb-2">
            <Sliders className="h-4 w-4 text-amber-500" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] font-bold">
              2. Materials, Texture & Finish
            </h3>
          </div>
          <p className="text-sm text-zinc-350 leading-relaxed font-sans">
            {visualGuide.materialsTextureFinish}
          </p>
        </div>

        {/* Brand Colors */}
        <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850 md:col-span-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] font-bold mb-3">
            3. Brand Core Color Palette (Fidelity Standards)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {visualGuide.colorPalette.map((col, idx) => {
              const { hex, name } = parseColor(col);
              return (
                <div key={idx} className="flex items-center gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-800 shadow-sm">
                  <div
                    className="w-10 h-10 rounded-lg border border-white/5 shrink-0 shadow-inner"
                    style={{ backgroundColor: hex }}
                  />
                  <div>
                    <div className="text-xs font-mono font-bold text-zinc-100">{hex}</div>
                    <div className="text-xs text-zinc-400 line-clamp-1">{name}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Branding & Logo Notes */}
        <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="h-4 w-4 text-amber-500" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] font-bold">
              4. Packaging & Logo Specifications
            </h3>
          </div>
          <p className="text-sm text-zinc-350 leading-relaxed font-sans">
            {visualGuide.brandingLogoNotes}
          </p>
        </div>

        {/* Aesthetic Vibe & Lighting */}
        <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-850">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] font-bold">
              5. Visual Atmosphere
            </h3>
          </div>
          <p className="text-sm text-zinc-350 leading-relaxed font-sans">
            {visualGuide.aestheticVibe}
          </p>
          <span className="text-[10px] text-amber-400 bg-amber-500/5 px-2 py-1 rounded mt-3 block font-semibold border border-amber-500/10 text-center uppercase tracking-wide">
            ⚠️ Environmental directive: Generated without human actors.
          </span>
        </div>
      </div>

      {/* Slogans Selector */}
      <div className="border-t border-zinc-800 pt-6">
        <label className="block text-xs font-mono uppercase tracking-widest text-[#a1a1aa] mb-3.5 font-bold">
          6. Select Campaign Tagline (Overlaid onto mediums)
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {suggestedSlogans.map((slogan, idx) => (
            <button
              key={idx}
              onClick={() => onSloganChange(slogan)}
              className={`p-3.5 text-left text-xs rounded-xl border transition flex items-start gap-2.5 cursor-pointer ${
                selectedSlogan === slogan
                  ? "border-amber-500 bg-amber-500/10 text-amber-300 font-bold ring-1 ring-amber-500/30"
                  : "border-zinc-800 hover:border-zinc-700 text-zinc-300 bg-zinc-950"
              }`}
            >
              <div className={`mt-0.5 rounded-full h-3 w-3 border flex items-center justify-center shrink-0 ${
                selectedSlogan === slogan ? "border-amber-500 bg-amber-500" : "border-zinc-700 bg-zinc-900"
              }`}>
                {selectedSlogan === slogan && <span className="h-1 w-1 bg-black rounded-full"></span>}
              </div>
              <span>{slogan}</span>
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Or type a custom tagline/slogan..."
            value={selectedSlogan}
            onChange={(e) => onSloganChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-zinc-950 text-zinc-100 placeholder-zinc-650"
          />
        </div>
      </div>
    </div>
  );
}
