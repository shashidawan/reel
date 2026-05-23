import React, { useState } from "react";
import { Sparkles, Loader2, RefreshCw } from "lucide-react";
import { VideoBlueprint } from "../types";

interface AIPromptInputProps {
  onBlueprintGenerated: (blueprint: VideoBlueprint) => void;
  currentTitle: string;
}

export default function AIPromptInput({ onBlueprintGenerated, currentTitle }: AIPromptInputProps) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/generate-blueprint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to generate your blueprint.");
      }

      const data = await res.json();
      
      // Inject unique client-side scene IDs on load so editing state works seamlessly
      const generatedBlueprint: VideoBlueprint = {
        ...data,
        scenes: data.scenes.map((scene: any, index: number) => ({
          ...scene,
          id: `sc-gen-${index}-${Date.now()}`
        }))
      };

      onBlueprintGenerated(generatedBlueprint);
      setPrompt("");
    } catch (err: any) {
      console.error("Client Error:", err);
      setErrorMsg(err.message || "An unexpected error occurred. Please check your network and attempt again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-dark-card border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden" id="ai-generator-panel">
      {/* Decorative backdrop glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-gradient-to-br from-brand-pink to-brand-orange rounded-xl text-black shadow-lg shadow-brand-pink/10">
          <Sparkles className="w-5 h-5 text-black" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-white uppercase tracking-tight">AI Script Director</h2>
          <p className="text-xs text-white/40 uppercase tracking-widest">Instantly generate structured 9:16 storyboards using Gemini</p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
            placeholder="Describe your video idea (e.g. 'A day as a coffee barista', '3 habits for better sleep', 'Colombo street food faluda cocktail')"
            rows={3}
            className="w-full text-sm bg-dark-bg border border-white/5 focus:border-brand-pink/50 rounded-xl p-4 text-[#E0E0E0] placeholder:text-white/30 focus:outline-none transition-all resize-none pr-12 focus:ring-1 focus:ring-brand-pink/20"
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="absolute right-3 bottom-4 p-2 rounded-lg bg-brand-pink text-black hover:bg-white disabled:bg-white/5 disabled:text-white/20 transition-all cursor-pointer font-bold transform active:scale-95"
            title="Generate custom script"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="text-xs font-mono py-2.5 px-3 bg-red-950/40 border border-red-900/50 text-red-400 rounded-lg animate-pulse">
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between text-xs text-white/40 gap-2">
          <span>Active Campaign: <strong className="text-[#FF2D95] font-mono tracking-wider">{currentTitle || "None"}</strong></span>
          <div className="flex items-center gap-1.5 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
            <span className="w-2 h-2 rounded-full bg-brand-pink inline-block animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider text-white/50">Server Proxy Verified</span>
          </div>
        </div>
      </form>
    </div>
  );
}
