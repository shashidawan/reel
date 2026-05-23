import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client helper
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined in the workspace secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API endpoint to generate storyboards/scripts
app.post("/api/generate-blueprint", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    res.status(400).json({ error: "A detailed prompt string is required." });
    return;
  }

  try {
    const aiInstance = getAI();
    const systemInstruction = `You are an expert social media content director, specialized in structuring virally successful 9:16 short-form video scripts (Instagram Reels, YouTube Shorts, and TikTok) for professional creators.

When given an idea or concept (e.g., "Sri Lankan Faluda recipe", "how to brew perfect espresso", "morning routines"), you must write a complete "9:16 Video Production Blueprint" containing:
1. An elegant, literal title (e.g. "Sri Lankan Faluda").
2. The recommended aspect ratio (always "9:16").
3. A customized color grading preset/advice (e.g., "Cinema Warm", "Teal & Orange", "Sunset Warmth", "Bright Pastel Vlog", "Moody Contrast").
4. A sound direction/music vibe suggestion (e.g., "Baila Remix (Lo-fi version)", "Lofi Chillhop", "Trending Tropical Beat").
5. A list of 5-6 precisely structured scenes, ordered sequentially:
   - sceneNumber: 1 to 6
   - shotType: e.g., "Wide (9:16)", "Macro", "Fast Cuts", "Medium", "Close-up", "Hero Shot", "High-Angle".
   - actionDescription: rich, specific visual scene instruction of what happens in the shot.
   - textOverlay: short, punchy screen text overlay (under 6 words, highly viral) with appropriate emojis (e.g., "Cooling Down... 🧊").
   - voiceoverText: what is spoken (or read by Text-to-Speech) during this scene. Keep it highly matching and under 15 words.
   - durationSeconds: estimated duration (typically between 2 and 5 seconds).
   - imageKeyword: 1-2 english search terms corresponding to this scene's visual content (e.g., "coffee", "beach", "shake", "pour", "happy") to help render mock visual layouts.
6. A set of 3-4 professional "AI Video Prompts" (to be used with Luma, Sora, Kling, or Runway Gen-3) corresponding to key scenes, following the format: "Vertical 9:16, [Shot style], [Visual details], dynamic lighting, ultra realistic 4k".
7. Editing instructions (e.g., speed ramping, exact cut points, transitions).
8. Captions: A list of 2-3 engaging, post captions/copy alternatives.
9. Hashtags: A list of 4-6 trending, relevant hashtags.

Return the result as a raw JSON matching the JSON schema. Everything must be descriptive, high quality, and not contain placeholder values. Provide only the JSON outcome.`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a 9:16 Video Production Blueprint for this idea: "${prompt}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            ratio: { type: Type.STRING },
            colorGrade: { type: Type.STRING },
            musicStyle: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  shotType: { type: Type.STRING },
                  actionDescription: { type: Type.STRING },
                  textOverlay: { type: Type.STRING },
                  voiceoverText: { type: Type.STRING },
                  durationSeconds: { type: Type.INTEGER },
                  imageKeyword: { type: Type.STRING }
                },
                required: [
                  "sceneNumber",
                  "shotType",
                  "actionDescription",
                  "textOverlay",
                  "voiceoverText",
                  "durationSeconds",
                  "imageKeyword"
                ]
              }
            },
            aiPrompts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            editingInstructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            captions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: [
            "title",
            "ratio",
            "colorGrade",
            "musicStyle",
            "scenes",
            "aiPrompts",
            "editingInstructions",
            "captions",
            "hashtags"
          ]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Unable to parse a response from the Gemini AI model.");
    }

    // Send the generated JSON back
    const parsedData = JSON.parse(jsonText);
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    res.status(500).json({ error: error.message || "An error occurred while generating the storyboard blueprint." });
  }
});

// Configure Vite middleware in development or serve static assets in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve client router fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ReelBlueprint Server] Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
