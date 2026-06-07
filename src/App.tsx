import React, { useState } from "react";
import { 
  Sparkles, 
  Layers, 
  ArrowLeft, 
  Wand2, 
  ShieldCheck, 
  Grid3X3, 
  Layers3, 
  Megaphone,
  AlertCircle
} from "lucide-react";
import BrandHeader from "./components/BrandHeader";
import BrandGuideForm from "./components/BrandGuideForm";
import BrandGuideSpec from "./components/BrandGuideSpec";
import AdMockupCard from "./components/AdMockupCard";
import { BrandSetup, BrandImage, MediumOption } from "./types";

const MEDIUMS_CONFIG: MediumOption[] = [
  {
    id: "billboard",
    name: "Express Roadside Billboard",
    description: "Massive roadside advertisement set against a clean modern city skyline background at golden hour.",
    icon: "Megaphone",
    aspectRatio: "16:9",
    mockupFrameStyle: "billboard"
  },
  {
    id: "newspaper",
    name: "Classic News Halftone Ad",
    description: "Authentic double-column vintage halftone printed ad clipping on soft textured newsprint paper pages.",
    icon: "Newspaper",
    aspectRatio: "4:3",
    mockupFrameStyle: "newspaper"
  },
  {
    id: "social_post",
    name: "Minimalist Social Post",
    description: "Elegant professional layout featuring flat lay product placement, natural morning sunlight, and shadows.",
    icon: "Layers3",
    aspectRatio: "1:1",
    mockupFrameStyle: "social_post"
  },
  {
    id: "bus_stop",
    name: "Glowing Bus Shelter Panel",
    description: "A digital backlit ad poster enclosure reflecting wet pavement night streets and warm urban bokeh.",
    icon: "Grid3X3",
    aspectRatio: "9:16",
    mockupFrameStyle: "bus_stop"
  },
  {
    id: "magazine",
    name: "Glossy Editorial Spread",
    description: "Luxury full-spread magazine printed advert framed by generous pristine white border negative spaces.",
    icon: "BookOpen",
    aspectRatio: "3:4",
    mockupFrameStyle: "magazine"
  }
];

export default function App() {
  const [setup, setSetup] = useState<BrandSetup | null>(null);
  const [selectedSlogan, setSelectedSlogan] = useState<string>("");
  const [isGuideLoading, setIsGuideLoading] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Maintain image state for our mediums
  const [images, setImages] = useState<Record<string, BrandImage>>(() => {
    const initial: Record<string, BrandImage> = {};
    MEDIUMS_CONFIG.forEach((m) => {
      initial[m.id] = {
        mediumId: m.id,
        imageUrl: null,
        promptUsed: null,
        status: "idle"
      };
    });
    return initial;
  });

  // Handle building brand guide
  const handleGenerateBrandGuide = async (formData: { 
    brandName: string; 
    productDescription: string; 
    brandValues: string; 
  }) => {
    setIsGuideLoading(true);
    setGlobalError(null);
    try {
      const response = await fetch("/api/brand/generate-guide", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to generate design guide.");
      }

      const data = await response.json();
      
      setSetup({
        brandName: formData.brandName,
        productDescription: formData.productDescription,
        brandValues: formData.brandValues,
        visualGuide: data.visualGuide,
        suggestedSlogans: data.suggestedSlogans
      });

      // Reset image states when new brand is configured
      const resetImages: Record<string, BrandImage> = {};
      MEDIUMS_CONFIG.forEach((m) => {
        resetImages[m.id] = {
          mediumId: m.id,
          imageUrl: null,
          promptUsed: null,
          status: "idle"
        };
      });
      setImages(resetImages);

      // Auto-select first suggested slogan
      if (data.suggestedSlogans && data.suggestedSlogans.length > 0) {
        setSelectedSlogan(data.suggestedSlogans[0]);
      } else {
        setSelectedSlogan("");
      }

    } catch (err: any) {
      console.error(err);
      setGlobalError(err.message || "An unexpected error occurred compiling physical brand specifications.");
    } finally {
      setIsGuideLoading(false);
    }
  };

  // Generate an individual medium advertisement
  const handleGenerateMedium = async (mediumId: string) => {
    if (!setup) return;

    // Set status to generating
    setImages((prev) => ({
      ...prev,
      [mediumId]: {
        ...prev[mediumId],
        status: "generating",
        error: undefined
      }
    }));

    try {
      const config = MEDIUMS_CONFIG.find((m) => m.id === mediumId);
      if (!config) throw new Error("Invalid medium specified.");

      const response = await fetch("/api/brand/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          brandName: setup.brandName,
          visualGuide: setup.visualGuide,
          medium: mediumId,
          slogan: selectedSlogan,
          aspectRatio: config.aspectRatio
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "API returned rendering failure.");
      }

      const data = await response.json();

      setImages((prev) => ({
        ...prev,
        [mediumId]: {
          mediumId,
          imageUrl: data.imageUrl,
          promptUsed: data.promptUsed,
          status: "success"
        }
      }));

    } catch (err: any) {
      console.error(`Error rendering medium ${mediumId}:`, err);
      setImages((prev) => ({
        ...prev,
        [mediumId]: {
          ...prev[mediumId],
          status: "failed",
          error: err.message || "Nano-Banana model timed out or encountered an error."
        }
      }));
    }
  };

  // Generate all mediums in sequence/parallel
  const handleImagineAll = async () => {
    if (!setup) return;
    setGlobalError(null);
    
    // Trigger all generations concurrently
    const promises = MEDIUMS_CONFIG.map((m) => handleGenerateMedium(m.id));
    await Promise.all(promises);
  };

  const handleReset = () => {
    setSetup(null);
    setGlobalError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      <BrandHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        
        {/* Global Error Banner */}
        {globalError && (
          <div className="p-4 bg-red-950/20 border border-red-900/40 rounded-2xl flex items-start gap-3 text-red-400 animate-fade-in glow-tint">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-500" />
            <div>
              <span className="font-semibold text-sm text-red-200">System Alert: </span>
              <span className="text-xs text-red-300">{globalError}</span>
            </div>
          </div>
        )}

        {/* STEP 1: INITIAL COMPILATION */}
        {!setup ? (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 uppercase inline-block">
                Consistent Product Simulation
              </span>
              <h1 className="font-display font-black text-4xl sm:text-5xl text-zinc-100 tracking-tight leading-none uppercase italic">
                Imagine Your Product <span className="text-amber-500">Everywhere</span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
                Describe a physical aesthetic concept and project it cleanly across billboards, vintage news press, minimalist social posts, transit shelter panels, and editorial spreads.
              </p>
            </div>

            <BrandGuideForm onSubmit={handleGenerateBrandGuide} isLoading={isGuideLoading} />
          </div>
        ) : (
          /* STEP 2 & 3: PLAYGROUND VIEW */
          <div className="space-y-8 animate-fade-in">
            {/* Nav back top bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center bg-zinc-900 p-4.5 rounded-3xl border border-zinc-800 shadow-2xl relative glow-tint">
              <button
                onClick={handleReset}
                className="flex items-center gap-2.5 text-xs font-bold text-zinc-450 hover:text-white px-4 py-2.5 rounded-xl hover:bg-zinc-950/50 transition cursor-pointer uppercase tracking-wider"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Configure Another Product</span>
              </button>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded">
                  Fidelity consistency guidelines active
                </span>
                <button
                  onClick={handleImagineAll}
                  className="bg-zinc-100 hover:bg-white text-black text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition duration-150 cursor-pointer w-full sm:w-auto justify-center"
                >
                  <Wand2 className="h-4 w-4 animate-pulse text-amber-500" />
                  <span>Imagine All Mediums</span>
                </button>
              </div>
            </div>

            {/* Layout Split: Spec Guide (left) and Media cards (right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Visual Specs standards guide */}
              <div className="lg:col-span-5 space-y-6">
                <BrandGuideSpec 
                  setup={setup} 
                  selectedSlogan={selectedSlogan}
                  onSloganChange={setSelectedSlogan}
                />
                
                <div className="bg-zinc-900 text-zinc-100 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
                  <div className="flex gap-3.5 items-start">
                    <ShieldCheck className="h-5.5 w-5.5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display font-bold uppercase tracking-widest text-[#a1a1aa] text-xs">Consistency Integrity Shield</h4>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                        To maintain absolute visual replication across varying mediums, the system encapsulates highly descriptive materials, hex colors, shape aesthetics, and alignment specs into the prompt context for the Nano-Banana image engine.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Creative playground of ad frame displays */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-2">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-zinc-100 uppercase italic tracking-wider flex items-center gap-2">
                      <Layers className="h-5 w-5 text-amber-500" />
                      Ad Campaign Mediums
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed max-w-[450px]">
                      Generate individual billboards or newspapers. Recompile images anytime to match slogans.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {MEDIUMS_CONFIG.map((medium) => (
                    <div key={medium.id} className={medium.id === "billboard" ? "sm:col-span-2" : ""}>
                      <AdMockupCard
                        medium={medium}
                        imageState={images[medium.id]}
                        brandName={setup.brandName}
                        onGenerate={() => handleGenerateMedium(medium.id)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 mt-16 text-center text-xs text-zinc-550 font-mono tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          Brand Builder Applet • Rendered via Nano-Banana Generative Model (gemini-2.5-flash)
        </div>
      </footer>
    </div>
  );
}
