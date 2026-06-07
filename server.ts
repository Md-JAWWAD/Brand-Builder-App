import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Lazy initializer for Gemini client to prevent crashing on boot if key is missing
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please set it in Settings > Secrets in AI Studio.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// 1. Generate Brand visual guide & specification based on product description to ensure consistency
app.post("/api/brand/generate-guide", async (req, res) => {
  try {
    const { brandName, productDescription, brandValues } = req.body;

    if (!brandName || !productDescription) {
      res.status(400).json({ error: "brandName and productDescription are required." });
      return;
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an elite, highly meticulous Brand Director and Product Visual Stylist. Your focus is to translate a raw product concept into a visually descriptive design guide that guarantees consistency across generative image model shots.
    
IMPORTANT CONSTRAINTS:
1. Every standard in this visual guide must be completely descriptive of the product's PHYSICAL form, texture, materials, and design.
2. The style guide must strictly command NO human beings, NO faces, NO hands, and NO people visible in any layout. 
3. Slogans should be highly engaging, professional, and luxurious.
4. Colors must be chosen strategically to match the brand identity.`;

    const userPrompt = `
Generate a design and visual consistency guide for:
- Brand Name: "${brandName}"
- Product Description: "${productDescription}"
- Brand Values: "${brandValues || "modern, premium, clean design"}"

Explain the visual specifications with high fidelity so that they can be fed into an image generator to produce identical products.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            visualGuide: {
              type: Type.OBJECT,
              properties: {
                productFormAndShape: { 
                  type: Type.STRING, 
                  description: "Extremely detailed physical shape, structure, dimensions, lid, and outline details (e.g. cylinder, bevelled edge, custom design features)." 
                },
                materialsTextureFinish: { 
                  type: Type.STRING, 
                  description: "Specific tactile characteristics (e.g. frosted amber glass, raw grain cedar, brushed seamless aluminum, matte sand powder coat)." 
                },
                colorPalette: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Exactly 3 distinct HEX colors and descriptive names that define the visual theme (e.g. #2C5E43: Forest Green)."
                },
                brandingLogoNotes: { 
                  type: Type.STRING, 
                  description: "Exact branding details, logo font styling and placement (e.g. minimalist debossed brand typography on lower third)." 
                },
                aestheticVibe: { 
                  type: Type.STRING, 
                  description: "The mood, environment standard, negative space, and studio lighting aesthetic (strictly excluding people)." 
                }
              },
              required: ["productFormAndShape", "materialsTextureFinish", "colorPalette", "brandingLogoNotes", "aestheticVibe"]
            },
            suggestedSlogans: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 highly compelling and professional tagline slogans for this brand and product."
            }
          },
          required: ["visualGuide", "suggestedSlogans"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Unable to extract design guide from Gemini.");
    }

    const payload = JSON.parse(text.trim());
    res.json(payload);
  } catch (error: any) {
    console.error("Error generating brand guide:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// 2. Generate Brand advertisement images on varying mediums using the requested Nano-Banana model (gemini-2.5-flash-image)
app.post("/api/brand/generate-image", async (req, res) => {
  try {
    const { brandName, visualGuide, medium, slogan, aspectRatio } = req.body;

    if (!brandName || !visualGuide || !medium) {
      res.status(400).json({ error: "brandName, visualGuide, and medium are required parameters." });
      return;
    }

    const ai = getGeminiClient();

    // Consolidate detailed visual specifications to maintain maximum product consistency
    const consistentProductDescription = `A premium luxury product branded '${brandName}'. Physical form: ${visualGuide.productFormAndShape}. Material texture: ${visualGuide.materialsTextureFinish}. Logo and Branding: ${visualGuide.brandingLogoNotes}. Primary brand color schemes: ${visualGuide.colorPalette.join(", ")}.`;

    const sloganOverlay = slogan ? `with clean modern overlay advertising typography reading: "${slogan}"` : "";

    let prompt = "";

    switch (medium) {
      case "billboard":
        prompt = `An expansive roadside advertising billboard containing a spectacular solo product shot of ${consistentProductDescription}. The billboard features ${sloganOverlay}. Background setting is an ultra-clean contemporary city highway curving under glowing sunset skies. Sophisticated luxury branding. CRITICAL: Strictly NO human beings, NO faces, NO hands, NO silhouettes, NO people in the entire image. Pure product-centric billboard placement.`;
        break;

      case "newspaper":
        prompt = `A realistic high-contrast newspaper advertisement layout printed on physical textured grey newsprint or paper, showcasing a single lifestyle shot of ${consistentProductDescription}. Elegant vintage newsprint halftone dots style texture. The ad layout contains a minimalist text header and the tagline "${slogan || 'The Standard'}". Surrounding columns of mock newspaper print text are softly visible. CRITICAL: Strictly NO human beings, NO people, NO hands, NO faces, NO silhouettes in of any kind.`;
        break;

      case "social_post":
        prompt = `An elite minimalist square ad display for social media featuring ${consistentProductDescription}. The single product stands beautifully on a clean textured matte concrete podium with subtle modern botanical dry stems off-center, bathed in soft morning window shadows. High fashion branding feel. CRITICAL: Strictly NO humans, NO hands, NO people, NO faces, NO bodies. Perfectly clean flat-lay presentation.`;
        break;

      case "bus_stop":
        prompt = `A glowing backlit glass advertising display poster cabinet standing at an elegant city bus terminal or transit stop during blue hour. Inside the illuminated ad frame, a beautiful promotional poster displaying ${consistentProductDescription} ${sloganOverlay}. Glistering wet pavement reflections and soft bokeh city lights in the empty background. CRITICAL: Strictly NO people, NO commuters, NO humans, NO hands. Only the glowing solo ad poster standing alone.`;
        break;

      case "magazine":
        prompt = `A stunning full-page luxury print ad spread inside a premium lifestyle architecture and design magazine. The facing page displays a centered elegant product photo of ${consistentProductDescription} surrounded by generous pristine empty white negative space. Sophisticated fine-print ad text is visible. Creative side-light rimming. CRITICAL: Strictly NO humans, NO hands, NO people, NO faces. Highly elegant and clean.`;
        break;

      default:
        prompt = `${consistentProductDescription} presented as a pristine commercial advertisement setup in a ${medium} context. Pure product focus. CRITICAL: Strictly NO people, NO humans, NO hands.`;
    }

    console.log(`Generating image using Nano-Banana model ('gemini-2.5-flash-image') with prompt: ${prompt}`);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio || "1:1",
        },
      },
    });

    let base64Image = "";
    const candidates = response.candidates;
    if (candidates && candidates.length > 0 && candidates[0].content && candidates[0].content.parts) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Image) {
      throw new Error("No image data returned from Nano-Banana model.");
    }

    res.json({
      imageUrl: `data:image/png;base64,${base64Image}`,
      promptUsed: prompt,
    });
  } catch (error: any) {
    console.error("Error generating brand image:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// -------------------------------------------------------------
// VITE AND STATIC SERVING
// -------------------------------------------------------------
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Server failed to build:", err);
});
