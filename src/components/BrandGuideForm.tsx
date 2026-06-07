import React, { useState } from "react";
import { Sparkles, ArrowRight, Loader } from "lucide-react";

interface BrandGuideFormProps {
  onSubmit: (data: { brandName: string; productDescription: string; brandValues: string }) => Promise<void>;
  isLoading: boolean;
}

const PRESETS = [
  {
    name: "Ceramic Coffee Mug",
    brandName: "Kōno",
    description: "A modern dual-walled ceramic travel coffee mug featuring an earthy speckled matte finish, a warm cork heat-sleeve band, and a spill-proof dark charcoal lid.",
    values: "minimalism, earthy natural aesthetic, premium precision craftsmanship",
  },
  {
    name: "Acoustic Speaker",
    brandName: "Sonos Wood",
    description: "An elegant cubical portable Bluetooth speaker wrapped in rich vertical walnut wood planks, custom brushed brass corner brackets, and a dark woven wool acoustic grill mesh.",
    values: "organic engineering, modern mid-century lifestyle, high-fidelity",
  },
  {
    name: "Artisanal Candle",
    brandName: "Solstice",
    description: "A luxury soy wax candle encased in a heavy, rough-hewn black slate stone cylinder with minimalist debossed brand typography on the lower edge, featuring a clean raw wooden wick.",
    values: "brutalist luxury, earthy wellness, architectural atmosphere",
  },
];

export default function BrandGuideForm({ onSubmit, isLoading }: BrandGuideFormProps) {
  const [brandName, setBrandName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [brandValues, setBrandValues] = useState("");

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setBrandName(preset.brandName);
    setProductDescription(preset.description);
    setBrandValues(preset.values);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim() || !productDescription.trim()) return;
    onSubmit({ brandName, productDescription, brandValues });
  };
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative glow-tint">
      <div className="mb-6">
        <h2 className="font-display font-bold text-xl text-zinc-100 tracking-tight uppercase italic flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" />
          Step 1: Product Specification
        </h2>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
          Describe your product idea. We will use a Gemini orchestrator to compile a high-fidelity visual design guide to guarantee consistency across mediums.
        </p>
      </div>

      {/* Preset Pickers */}
      <div className="mb-6">
        <span className="text-xs font-mono text-zinc-500 block mb-2.5 uppercase tracking-wider font-semibold">
          Or apply a luxury product preset:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleApplyPreset(p)}
              disabled={isLoading}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-zinc-800 bg-zinc-950 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition cursor-pointer disabled:opacity-50"
            >
              ✨ {p.name}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="brandName" className="block text-xs font-mono uppercase tracking-widest text-[#a1a1aa] mb-2 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
            Brand Name *
          </label>
          <input
            id="brandName"
            type="text"
            required
            disabled={isLoading}
            placeholder="e.g. SOLIS"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-zinc-950 text-zinc-100 placeholder-zinc-600 transition"
          />
        </div>

        <div>
          <label htmlFor="productDescription" className="block text-xs font-mono uppercase tracking-widest text-[#a1a1aa] mb-2 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
            Product Description *
          </label>
          <textarea
            id="productDescription"
            rows={4}
            required
            disabled={isLoading}
            placeholder="Describe physical specifications (e.g. A minimalist, brushed titanium espresso machine with amber glass accents and tactile mechanical toggle switches. )"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-zinc-950 text-zinc-100 placeholder-zinc-600 resize-y transition"
          />
          <span className="text-xs text-zinc-500 mt-1.5 block">
            Be structural and concrete. Specify details like finish, shape, and lid materials.
          </span>
        </div>

        <div>
          <label htmlFor="brandValues" className="block text-xs font-mono uppercase tracking-widest text-[#a1a1aa] mb-2 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
            Brand Values & Aesthetic Vibe (Optional)
          </label>
          <input
            id="brandValues"
            type="text"
            disabled={isLoading}
            placeholder="e.g. sustainability, high-fashion minimalism, brutalist concrete shadows"
            value={brandValues}
            onChange={(e) => setBrandValues(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-zinc-950 text-zinc-100 placeholder-zinc-600 transition"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !brandName.trim() || !productDescription.trim()}
          className="w-full mt-2 py-4 px-4 rounded-xl font-display font-bold text-sm text-black bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-850 disabled:text-zinc-600 flex items-center justify-center gap-2 transition cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader className="h-4 w-4 animate-spin text-black" />
              <span className="text-black font-extrabold tracking-tight">Analyzing & Compiling Guidelines...</span>
            </>
          ) : (
            <>
              <span className="uppercase tracking-wider font-extrabold">Compile Brand Visual Spec</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
