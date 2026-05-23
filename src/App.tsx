import React, { useState, useEffect } from "react";
import { Film, Sliders, Copy, Download, RefreshCw, FileText, Check, Music, Palette, CheckSquare } from "lucide-react";
import { VideoBlueprint } from "./types";
import { DEFAULT_FALUDA_BLUEPRINT } from "./data/defaultBlueprint";
import VerticalPlayer from "./components/VerticalPlayer";
import StoryboardTabs from "./components/StoryboardTabs";
import AIPromptInput from "./components/AIPromptInput";

export default function App() {
  const [blueprint, setBlueprint] = useState<VideoBlueprint>(DEFAULT_FALUDA_BLUEPRINT);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [exportCopied, setExportCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Global blueprint settings edit state
  const [editTitle, setEditTitle] = useState(DEFAULT_FALUDA_BLUEPRINT.title);
  const [editMusic, setEditMusic] = useState(DEFAULT_FALUDA_BLUEPRINT.musicStyle);
  const [editColor, setEditColor] = useState(DEFAULT_FALUDA_BLUEPRINT.colorGrade);

  // Sync settings inputs when blueprint state updates (e.g., from Gemini generation)
  useEffect(() => {
    setEditTitle(blueprint.title);
    setEditMusic(blueprint.musicStyle);
    setEditColor(blueprint.colorGrade);
    setActiveSceneIndex(0); // Reset simulation index on generation
  }, [blueprint]);

  // Handle manual saving of global settings fields
  const handleSaveGlobalSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setBlueprint((prev) => ({
      ...prev,
      title: editTitle,
      musicStyle: editMusic,
      colorGrade: editColor,
    }));
  };

  const handleResetToDefault = () => {
    if (confirm("Are you sure you want to restore the default Sri Lankan Faluda recipe storyboard? This will discard your current script edits.")) {
      setBlueprint(DEFAULT_FALUDA_BLUEPRINT);
    }
  };

  // Build clean markdown text of the blueprint
  const generateMarkdownExport = (): string => {
    let md = `# 🎬 9:16 Video Production Blueprint: ${blueprint.title}\n\n`;
    md += `**Aspect Ratio:** ${blueprint.ratio}\n`;
    md += `**Color Grade Guide:** ${blueprint.colorGrade}\n`;
    md += `**Sound Vibe:** ${blueprint.musicStyle}\n\n`;
    md += `## 📽️ Scene-By-Scene Storyboard\n\n`;
    
    md += `| Scene | Shot Type | Action Description | Text Overlay | Speech/Voiceover | Duration |\n`;
    md += `| :---: | :--- | :--- | :--- | :--- | :---: |\n`;
    
    blueprint.scenes.forEach((scene) => {
      md += `| **${scene.sceneNumber}** | ${scene.shotType} | ${scene.actionDescription} | *"${scene.textOverlay}"* | "${scene.voiceoverText || "None"}" | ${scene.durationSeconds}s |\n`;
    });
    
    md += `\n## 🤖 AI Video Prompts (Sora, Runway, Luma)\n\n`;
    blueprint.aiPrompts.forEach((prompt, index) => {
      md += `${index + 1}. **Clip ${index + 1}:** \`${prompt}\`\n`;
    });
    
    md += `\n## ⚙️ Editing Instructions & Sync Cues\n\n`;
    blueprint.editingInstructions.forEach((inst) => {
      md += `- ${inst}\n`;
    });
    
    md += `\n## 📱 Social Copy (Captions & Tags)\n\n`;
    md += `### Captions alternatives:\n`;
    blueprint.captions.forEach((cap) => {
      md += `- *"${cap}"*\n`;
    });
    
    md += `\n### Hashtags:\n`;
    md += `${blueprint.hashtags.map((h) => `#${h}`).join(" ")}\n`;
    
    return md;
  };

  const handleCopyExportMarkdown = () => {
    const markdown = generateMarkdownExport();
    navigator.clipboard.writeText(markdown);
    setExportCopied(true);
    setTimeout(() => setExportCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-dark-bg font-sans text-[#E0E0E0] flex flex-col selection:bg-brand-pink/30 selection:text-brand-pink" id="application-root">
      {/* GLOBAL HEAD ACTIONS / NAVIGATION HEADER */}
      <header className="border-b border-white/10 bg-[#0F0F0F] sticky top-0 z-40 px-4 sm:px-6 py-5" id="app-header-navigation">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-brand-pink to-brand-orange rounded-xl text-black shadow-md shadow-brand-pink/10">
              <Film className="w-5 h-5 text-black animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-brand-pink text-black text-[9px] font-black rounded uppercase tracking-wider italic">Production Ready</span>
                <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">ID: SL-2024-FALUDA</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-light tracking-tight text-white uppercase mt-0.5">
                <span className="font-black italic text-brand-pink">Faluda</span> Blueprint
              </h1>
            </div>
          </div>

          {/* Core action bar (Reset, Print, Export) */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleResetToDefault}
              className="px-3.5 py-1.5 rounded-lg border border-white/10 bg-[#0F0F0F] hover:bg-white/5 text-[10px] font-bold uppercase tracking-wider text-white/80 cursor-pointer transition-colors"
              title="Reset blueprint to Sri Lankan Faluda"
            >
              Reset to Faluda 🇱🇰
            </button>

            <button
              onClick={handleCopyExportMarkdown}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-brand-pink text-black hover:text-white text-[10px] font-bold uppercase tracking-wider border-none cursor-pointer transition-all"
              title="Copy complete blueprint as markdown text payload"
            >
              {exportCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsExporting(prev => !prev)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isExporting 
                  ? "bg-brand-pink text-black" 
                  : "bg-brand-pink/15 hover:bg-brand-pink text-brand-pink hover:text-black border border-brand-pink/20"
              }`}
              title="View full readable production script sheet"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isExporting ? "Close Sheet" : "Production Sheet"}</span>
            </button>
          </div>

        </div>
      </header>

      {/* PRIMARY CONTAINER BODY */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6" id="primary-content-viewport">
        
        {/* TOP LEVEL: Description Prompt generator */}
        <AIPromptInput
          onBlueprintGenerated={(newBlueprint) => setBlueprint(newBlueprint)}
          currentTitle={blueprint.title}
        />

        {isExporting ? (
          /* FULL EXPORT/PRODUCTION VIEW SHEET */
          <div className="bg-dark-card border border-white/10 rounded-2xl p-6 sm:p-8 animate-fade-in" id="production-sheet-view">
            <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
              <div>
                <span className="text-[9px] uppercase font-mono tracking-widest text-brand-pink font-bold block mb-1">RAW EXPORT / PRINTABLE COURIER DIRECTIVE</span>
                <h2 className="text-2xl font-display font-light text-white uppercase"><span className="font-black italic text-brand-pink">{blueprint.title}</span> Storyboard Sheet</h2>
              </div>
              <button
                onClick={() => setIsExporting(false)}
                className="text-[10px] font-bold uppercase tracking-wider text-white/50 hover:text-white border border-white/10 bg-[#0F0F0F] px-3.5 py-1.5 rounded-lg"
              >
                Return to Editor
              </button>
            </div>

            <div className="space-y-6 text-white/80 font-mono text-xs sm:text-sm leading-relaxed max-h-[600px] overflow-y-auto pr-2 bg-black/60 p-6 rounded-xl border border-white/5">
              <pre className="whitespace-pre-wrap font-mono text-white/70">
                {generateMarkdownExport()}
              </pre>
            </div>
            
            <div className="mt-5 flex justify-end">
              <button
                onClick={handleCopyExportMarkdown}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-pink hover:bg-white text-black font-bold uppercase tracking-widest text-[10px] transition-all"
              >
                <Copy className="w-4 h-4" /> Copy Entire Markdown Output
              </button>
            </div>
          </div>
        ) : (
          /* CORE DUAL-PANE PRODUCTION EDITOR STUDIO */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="dual-pane-editor-studio">
            
            {/* LEFT / PLAYER SIMULATION PANE (Pitted inside lg:col-span-4) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <VerticalPlayer
                scenes={blueprint.scenes}
                activeSceneIndex={activeSceneIndex}
                onSceneSelected={(idx) => setActiveSceneIndex(idx)}
                musicStyle={blueprint.musicStyle}
                colorPreset={blueprint.colorGrade}
              />

              {/* SIMULATOR QUICK INFO BANNER */}
              <div className="bg-dark-card/60 border border-white/5 rounded-xl p-4 text-xs">
                <h4 className="font-semibold text-brand-pink uppercase tracking-widest text-[10px] mb-1.5 flex items-center gap-1">
                  💡 How it works
                </h4>
                <p className="text-white/50 leading-relaxed font-sans font-normal">
                  The visual mock runs sequentially, taking the times set on each scene. You can toggle synth audio to hear procedural backbeats, edit metadata cards, or copy AI clip prompts to inject custom video files later!
                </p>
              </div>
            </div>

            {/* RIGHT / STORYBOARD SETTINGS PANE (lg:col-span-8) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* GLOBAL METADATA ACCORDION FRAME */}
              <div className="bg-dark-card border border-white/10 rounded-2xl p-5 shadow-xl">
                <h3 className="text-xs uppercase tracking-widest font-mono text-white/60 font-bold mb-4 flex items-center gap-1.5 border-b border-white/5 pb-2">
                  <Sliders className="w-4 h-4 text-brand-pink" /> Vibe & Audio Configuration
                </h3>

                <form onSubmit={handleSaveGlobalSettings} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[9px] uppercase font-mono tracking-widest text-white/40 block mb-1.5 font-bold">Project Title</label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="e.g. Chocolate Cookies"
                      className="w-full text-xs bg-dark-bg border border-white/5 focus:border-brand-pink/50 rounded-xl px-3 py-2.5 text-[#E0E0E0] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] uppercase font-mono tracking-widest text-white/40 block mb-1.5 font-bold">Score Backing Vibe</label>
                    <div className="relative">
                      <Music className="w-3.5 h-3.5 text-white/30 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={editMusic}
                        onChange={(e) => setEditMusic(e.target.value)}
                        placeholder="Baila House Beat"
                        className="w-full text-xs bg-dark-bg border border-white/5 focus:border-brand-pink/50 rounded-xl pl-9 pr-3 py-2.5 text-[#E0E0E0] outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-[9px] uppercase font-mono tracking-widest text-white/40 block mb-1.5 font-bold">Color Grading advice</label>
                    <div className="relative">
                      <Palette className="w-3.5 h-3.5 text-white/30 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={editColor}
                        onChange={(e) => setEditColor(e.target.value)}
                        placeholder="Cinema Warmth +10"
                        className="w-full text-xs bg-dark-bg border border-white/5 focus:border-brand-pink/50 rounded-xl pl-9 pr-3 py-2.5 text-[#E0E0E0] outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3 flex justify-end mt-1">
                    <button
                      type="submit"
                      disabled={editTitle === blueprint.title && editMusic === blueprint.musicStyle && editColor === blueprint.colorGrade}
                      className="px-4 py-2 rounded-lg bg-brand-pink hover:bg-white text-black text-[10px] font-bold uppercase tracking-wider cursor-pointer disabled:opacity-20 disabled:pointer-events-none transition-all"
                    >
                      Update Global Vibe Specs
                    </button>
                  </div>
                </form>
              </div>

              {/* TABS COMPONENT CONTAINING DIRECT STORYBOARD DATA */}
              <StoryboardTabs
                blueprint={blueprint}
                activeSceneIndex={activeSceneIndex}
                onSceneSelected={(idx) => setActiveSceneIndex(idx)}
                onBlueprintUpdated={(updatedBlueprint) => setBlueprint(updatedBlueprint)}
              />

            </div>

          </div>
        )}

      </main>

      {/* FOOTER FOOTNOTES */}
      <footer className="border-t border-white/10 bg-[#0F0F0F] py-8 text-center text-xs text-white/40" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ReelBlueprint Studio. All visual assets curated via Unsplash license.</p>
          <div className="flex items-center gap-4 text-white/50">
            <span className="font-mono text-[10px] uppercase tracking-tighter">Ratio: 1080 x 1920 (9:16)</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-tighter">Model: gemini-3.5-flash</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
