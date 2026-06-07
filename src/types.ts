export interface BrandVisualGuide {
  productFormAndShape: string;
  materialsTextureFinish: string;
  colorPalette: string[]; // e.g. ["#2C5E43: Forest Green", ...]
  brandingLogoNotes: string;
  aestheticVibe: string;
}

export interface BrandSetup {
  brandName: string;
  productDescription: string;
  brandValues: string;
  visualGuide: BrandVisualGuide;
  suggestedSlogans: string[];
}

export interface MediumOption {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
  mockupFrameStyle: string; // UI layout class for framing
}

export interface BrandImage {
  mediumId: string;
  imageUrl: string | null;
  promptUsed: string | null;
  status: "idle" | "generating" | "success" | "failed";
  error?: string;
}
