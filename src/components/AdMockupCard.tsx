import React, { useState } from "react";
import { 
  ImageIcon, 
  Sparkles, 
  Loader, 
  Eye, 
  RefreshCw, 
  Heart, 
  MessageCircle, 
  Compass, 
  BookOpen, 
  Newspaper, 
  Maximize2 
} from "lucide-react";
import { BrandImage, MediumOption } from "../types";

interface AdMockupCardProps {
  medium: MediumOption;
  imageState: BrandImage;
  brandName: string;
  onGenerate: () => Promise<void>;
}

export default function AdMockupCard({ medium, imageState, brandName, onGenerate }: AdMockupCardProps) {
  const [showPromptDetails, setShowPromptDetails] = useState(false);

  // Map ratio classes
  const aspectRatios = {
    "1:1": "aspect-[1/1]",
    "3:4": "aspect-[3/4]",
    "4:3": "aspect-[4/3]",
    "9:16": "aspect-[9/16]",
    "16:9": "aspect-[16/9]"
  };

  const currentRatioClass = aspectRatios[medium.aspectRatio] || "aspect-[1/1]";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full transition duration-300 hover:border-zinc-700">
      {/* Card Header */}
      <div className="p-5 border-b border-zinc-800/60 bg-zinc-950/40 flex justify-between items-center">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold block mb-1">
            {medium.aspectRatio} Medium Specs
          </span>
          <h3 className="font-display font-extrabold text-base text-zinc-100 leading-snug uppercase italic tracking-tight">
            {medium.name}
          </h3>
        </div>
        <div className="text-amber-400 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-xl text-xs font-mono font-bold tracking-widest">
          {medium.id.toUpperCase()}
        </div>
      </div>

      {/* Interactive Mockup Container */}
      <div className="p-6 bg-zinc-950/50 flex-1 flex flex-col justify-center items-center min-h-[320px]">
        
        {/* IDLE / BEFORE IMAGINING STATE - Clean blueprints panel */}
        {imageState.status === "idle" && (
          <div className={`w-full max-w-sm ${currentRatioClass} rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/60 flex flex-col items-center justify-center p-6 text-center shadow-inner relative overflow-hidden group`}>
            {/* Grid blueprint backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
            
            <div className="relative z-10 space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-zinc-950 border border-zinc-850 flex items-center justify-center mx-auto text-zinc-450 group-hover:text-amber-400 group-hover:border-zinc-750 transition duration-300">
                <ImageIcon className="h-6 w-6 stroke-[1.5]" />
              </div>
              <div>
                <p className="font-display font-bold text-xs text-zinc-400 uppercase tracking-widest">Awaiting Blueprint Render</p>
                <p className="text-xs text-zinc-550 mt-1 max-w-[210px] mx-auto leading-relaxed">{medium.description}</p>
              </div>
              <button
                onClick={onGenerate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg text-black bg-[#fafafa] hover:bg-amber-400 hover:text-black transition cursor-pointer uppercase tracking-wider"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Render Shot</span>
              </button>
            </div>
          </div>
        )}

        {/* GENERATING STATE - Cyber-grid telemetry loader */}
        {imageState.status === "generating" && (
          <div className={`w-full max-w-sm ${currentRatioClass} rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col items-center justify-center p-6 text-center shadow-2xl relative overflow-hidden`}>
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.7),rgba(24,24,27,0.9))]"></div>
            
            {/* Scanning line animation */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-amber-500/80 shadow-[0_0_10px_rgba(245,158,11,0.8)] animate-bounce"></div>
            
            <div className="relative z-10 space-y-4">
              <div className="relative h-14 w-14 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-t-2 border-b-2 border-amber-500 animate-spin"></div>
                <Loader className="h-5 w-5 text-amber-500 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <p className="font-display font-bold text-sm text-zinc-200 uppercase tracking-widest italic text-center">Configuring Nano-Banana...</p>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest max-w-[190px] mx-auto animate-pulse leading-normal">
                  Rendering consistency layers & compositions
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FAILED STATE */}
        {imageState.status === "failed" && (
          <div className={`w-full max-w-sm ${currentRatioClass} rounded-2xl border-2 border-red-950 bg-red-950/20 flex flex-col items-center justify-center p-6 text-center relative`}>
            <div className="space-y-3">
              <div className="text-red-400 font-mono text-xs font-bold uppercase tracking-widest bg-red-950/80 px-3.5 py-1.5 rounded-full inline-block border border-red-900/40">
                Render Error
              </div>
              <p className="text-xs text-zinc-400 max-w-[200px] mx-auto leading-relaxed">
                {imageState.error || "Generation timed out. Please check your Gemini API key activation."}
              </p>
              <button
                onClick={onGenerate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg text-white bg-red-900 hover:bg-red-800 transition cursor-pointer uppercase tracking-wider font-bold"
              >
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                <span>Re-trying Render</span>
              </button>
            </div>
          </div>
        )}

        {/* SUCCESS STATE - Physical environment framing simulator */}
        {imageState.status === "success" && imageState.imageUrl && (
          <div className="w-full max-w-sm">
            {/* 1. BILLBOARD MOCKUP WRAPPER */}
            {medium.id === "billboard" && (
              <div className="bg-zinc-900 rounded-3xl p-4.5 border border-zinc-800 shadow-2xl relative group w-full">
                {/* Simulated landscape backdrop sky */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4/5 h-3 bg-gradient-to-t from-zinc-800/40 to-transparent rounded-t-full -z-10 opacity-70"></div>
                
                {/* Main image */}
                <div className={`relative overflow-hidden rounded-xl bg-zinc-950 border border-zinc-750 shadow-inner ${currentRatioClass}`}>
                  <img 
                    src={imageState.imageUrl} 
                    alt="Billboard Campaign" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover select-none"
                  />
                  {/* Subtle glare reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none"></div>
                </div>

                {/* Roadside steel columns */}
                <div className="flex justify-between px-10 mt-3">
                  <div className="w-2 h-16 bg-gradient-to-r from-zinc-800 to-zinc-900 border-x border-zinc-700/30 rounded-b"></div>
                  <div className="w-2 h-16 bg-gradient-to-r from-zinc-800 to-zinc-900 border-x border-zinc-700/30 rounded-b"></div>
                </div>
                {/* Bottom soil strip */}
                <div className="w-full h-1 bg-zinc-800 rounded mt-[-4px]"></div>
              </div>
            )}

            {/* 2. NEWSPAPER MOCKUP WRAPPER */}
            {medium.id === "newspaper" && (
              <div className="bg-zinc-100 rounded-3xl p-5 sm:p-6 border-4 border-black shadow-2xl relative w-full overflow-hidden text-black font-sans">
                {/* Paper crease shadow effect */}
                <div className="absolute top-0 bottom-0 left-1/2 w-[4px] bg-gradient-to-r from-black/15 via-transparent to-black/15 blur-xs pointer-events-none"></div>
                
                {/* Surrounding news mock headlines */}
                <div className="flex justify-between items-center text-[8px] font-bold border-b-2 border-black pb-2 mb-3 text-black uppercase tracking-widest font-mono">
                  <span>DAILY CHRONICLE</span>
                  <span>MARKET REPORT</span>
                  <span>ISSUE NO. 9421</span>
                </div>

                {/* Halftone image display */}
                <div className={`relative overflow-hidden border-2 border-black rounded-lg ${currentRatioClass}`}>
                  <img 
                    src={imageState.imageUrl} 
                    alt="Newspaper Print Advertisement" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter contrast-125 brightness-95 grayscale"
                  />
                  {/* Newspaper yellow-tint paper overlay texture filter */}
                  <div className="absolute inset-0 bg-amber-500/5 mix-blend-multiply pointer-events-none"></div>
                </div>

                <div className="mt-3.5 leading-relaxed font-serif text-[10px] text-zinc-900 font-bold italic">
                  THE FUTURE ERA of home brewing and craft product aesthetics has officially commenced standard trials...
                </div>
              </div>
            )}

            {/* 3. SOCIAL POST MOCKUP WRAPPER */}
            {medium.id === "social_post" && (
              <div className="bg-zinc-900 rounded-3xl border border-zinc-800 shadow-2xl w-full overflow-hidden text-zinc-100 font-sans">
                {/* Social Header */}
                <div className="px-4.5 py-3.5 flex items-center justify-between border-b border-zinc-800/50 bg-zinc-950/20">
                  <div className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-sm bg-amber-500 flex items-center justify-center font-bold text-[9px] text-black uppercase tracking-widest">
                      {brandName.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-zinc-100 leading-none tracking-wide">{brandName.toLowerCase()}</div>
                      <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Sponsored • Campaign</div>
                    </div>
                  </div>
                  <Maximize2 className="h-3.5 w-3.5 text-zinc-500" />
                </div>

                {/* Social Image */}
                <div className={`relative overflow-hidden bg-zinc-950 ${currentRatioClass}`}>
                  <img 
                    src={imageState.imageUrl} 
                    alt="Social Flatlay Shot" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover shadow-inner"
                  />
                </div>

                {/* Social Actions */}
                <div className="p-4 space-y-2">
                  <div className="flex gap-3 text-zinc-400">
                    <Heart className="h-4 w-4 stroke-[2] fill-amber-500 text-amber-500 cursor-pointer" />
                    <MessageCircle className="h-4 w-4 stroke-[2]" />
                    <Compass className="h-4 w-4 stroke-[2]" />
                  </div>
                  <div className="text-xs text-zinc-350 leading-relaxed">
                    <span className="font-extrabold text-white mr-1.5">{brandName.toLowerCase()}</span>{" "}
                    <span className="text-zinc-400 font-medium">Reconciling visual replication parameters and texture consistency across campaigns.</span>
                  </div>
                </div>
              </div>
            )}

            {/* 4. BUS STOP POSTER MOCKUP WRAPPER */}
            {medium.id === "bus_stop" && (
              <div className="bg-zinc-950 p-4.5 rounded-3xl border border-zinc-800 shadow-2xl relative w-full overflow-hidden flex flex-col items-center">
                
                {/* Glowing status light display */}
                <div className="absolute top-2 w-14 h-1 bg-amber-500/80 shadow-[0_0_12px_#f59e0b] rounded"></div>
                
                {/* Glass poster showcase display */}
                <div className={`relative overflow-hidden w-full rounded-2xl border border-white/10 ${currentRatioClass} bg-black flex items-center justify-center`}>
                  <img 
                    src={imageState.imageUrl} 
                    alt="Backlit Shelter Poster" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle ambient blur backlight shadow */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),rgba(0,0,0,0.55))] pointer-events-none"></div>
                  {/* Backlit glow overlay */}
                  <div className="absolute inset-0 bg-white/2 opacity-20 mix-blend-overlay pointer-events-none"></div>
                </div>

                <div className="mt-3 text-[8px] font-mono tracking-widest text-zinc-500 font-bold uppercase">
                  GLOWPOSTER SYSTEM // TRANSIT_STEEL
                </div>
              </div>
            )}

            {/* 5. MAGAZINE AD MOCKUP WRAPPER */}
            {medium.id === "magazine" && (
              <div className="bg-zinc-50 rounded-2xl p-4 sm:p-5 border border-zinc-200 shadow-2xl relative w-full flex gap-1.5">
                
                {/* Left Page (Text / Editorial Title) */}
                <div className="w-1/3 border-r border-zinc-200 pr-2.5 flex flex-col justify-between py-2.5 text-left text-zinc-900">
                  <div>
                    <div className="text-[6px] font-semibold tracking-wider font-mono text-zinc-400">DESIGN ANNUAL</div>
                    <div className="text-xs font-display font-black text-black mt-1 uppercase tracking-tight">The Form</div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1 w-full bg-zinc-200 rounded-full"></div>
                    <div className="h-1 w-4/5 bg-zinc-200 rounded-full"></div>
                    <div className="h-1 w-2/3 bg-zinc-200 rounded-full"></div>
                  </div>
                  <div className="text-[5px] text-zinc-400 font-mono font-bold tracking-widest">PAGE 104</div>
                </div>

                {/* Right Page (Full-page gloss advert) */}
                <div className="w-2/3 pl-2.5 flex flex-col justify-center">
                  <div className={`relative overflow-hidden rounded-lg bg-zinc-950 shadow-2xl ${currentRatioClass}`}>
                    <img 
                      src={imageState.imageUrl} 
                      alt="Magazine Full-Page Ad" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {/* Gloss sheen */}
                    <div className="absolute top-0 bottom-0 left-1/4 w-1/4 bg-white/10 transform -skew-x-12 pointer-events-none"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Campaign Details Footer */}
      {imageState.status === "success" && (
        <div className="p-4 border-t border-zinc-800 bg-zinc-950/30 text-xs">
          <div className="flex justify-between items-center">
            <button
              onClick={() => setShowPromptDetails(!showPromptDetails)}
              className="text-zinc-450 hover:text-zinc-100 font-mono flex items-center gap-1 cursor-pointer uppercase tracking-wider text-[10px] font-bold"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{showPromptDetails ? "Hide Prompt Specs" : "Inspect Prompt Specs"}</span>
            </button>
            <button
              onClick={onGenerate}
              className="text-amber-500 hover:text-amber-400 font-extrabold font-display flex items-center gap-1.5 cursor-pointer uppercase tracking-wider text-[10px]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Re-Imagine</span>
            </button>
          </div>
          
          {showPromptDetails && imageState.promptUsed && (
            <div className="mt-3 p-3 bg-zinc-950 text-zinc-300 rounded-xl font-mono text-[10px] uppercase leading-relaxed max-h-[160px] overflow-y-auto border border-zinc-850 animate-fade-in whitespace-pre-wrap">
              {imageState.promptUsed}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
