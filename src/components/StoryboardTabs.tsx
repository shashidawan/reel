import React, { useState } from "react";
import { Clipboard, Check, Edit2, CheckCircle2, Plus, Trash2, Video, FileText, Hash, Compass, ArrowUp, ArrowDown } from "lucide-react";
import { StoryboardScene, VideoBlueprint } from "../types";

interface StoryboardTabsProps {
  blueprint: VideoBlueprint;
  activeSceneIndex: number;
  onSceneSelected: (index: number) => void;
  onBlueprintUpdated: (blueprint: VideoBlueprint) => void;
}

type TabType = "scenes" | "prompts" | "captions" | "production";

export default function StoryboardTabs({
  blueprint,
  activeSceneIndex,
  onSceneSelected,
  onBlueprintUpdated,
}: StoryboardTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("scenes");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  
  // In-line editing scene index tracker
  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);
  
  // Local edit states
  const [editShotType, setEditShotType] = useState("");
  const [editAction, setEditAction] = useState("");
  const [editOverlay, setEditOverlay] = useState("");
  const [editVoiceover, setEditVoiceover] = useState("");
  const [editDuration, setEditDuration] = useState(3);
  const [editImageKeyword, setEditImageKeyword] = useState("");

  const copyToClipboard = (text: string, index: number, isCaption = false) => {
    navigator.clipboard.writeText(text);
    if (isCaption) {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } else {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const handleStartEdit = (scene: StoryboardScene) => {
    setEditingSceneId(scene.id);
    setEditShotType(scene.shotType);
    setEditAction(scene.actionDescription);
    setEditOverlay(scene.textOverlay);
    setEditVoiceover(scene.voiceoverText);
    setEditDuration(scene.durationSeconds);
    setEditImageKeyword(scene.imageKeyword);
  };

  const handleSaveScene = (id: string) => {
    const updatedScenes = blueprint.scenes.map((scene) => {
      if (scene.id === id) {
        return {
          ...scene,
          shotType: editShotType,
          actionDescription: editAction,
          textOverlay: editOverlay,
          voiceoverText: editVoiceover,
          durationSeconds: Number(editDuration),
          imageKeyword: editImageKeyword,
        };
      }
      return scene;
    });

    onBlueprintUpdated({
      ...blueprint,
      scenes: updatedScenes,
    });
    setEditingSceneId(null);
  };

  const handleAddScene = () => {
    const nextNum = blueprint.scenes.length + 1;
    const newScene: StoryboardScene = {
      id: `sc-custom-${Date.now()}`,
      sceneNumber: nextNum,
      shotType: "Medium",
      actionDescription: "Describe what occurs visually in this film clip...",
      textOverlay: "NEW ALERT 🚨",
      voiceoverText: "A brief speaking narration or sound description.",
      durationSeconds: 3,
      imageKeyword: "recipe",
    };

    onBlueprintUpdated({
      ...blueprint,
      scenes: [...blueprint.scenes, newScene],
    });
  };

  const handleDeleteScene = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (blueprint.scenes.length <= 1) return; // Retain at least one scene

    const filtered = blueprint.scenes.filter((s) => s.id !== id);
    // Re-index scene numbers sequentially
    const reindexed = filtered.map((scene, idx) => ({
      ...scene,
      sceneNumber: idx + 1,
    }));

    onBlueprintUpdated({
      ...blueprint,
      scenes: reindexed,
    });

    // Reset active cursor if it was pointing out-of-bounds
    if (activeSceneIndex >= reindexed.length) {
      onSceneSelected(0);
    }
  };

  // Move scenes up and down in ordering queue
  const handleMoveSceneInQueue = (index: number, direction: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = [...blueprint.scenes];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    
    if (targetIdx < 0 || targetIdx >= updated.length) return;

    // Swap elements
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    // Re-sequentialize scene numbers
    const reindexed = updated.map((v, i) => ({
      ...v,
      sceneNumber: i + 1,
    }));

    onBlueprintUpdated({
      ...blueprint,
      scenes: reindexed,
    });
    onSceneSelected(targetIdx);
  };

  const tabs: { id: TabType; name: string; icon: React.ReactNode }[] = [
    { id: "scenes", name: "Storyboard Scenes", icon: <Video className="w-4 h-4" /> },
    { id: "prompts", name: "AI Prompts (Sora/Runway)", icon: <Compass className="w-4 h-4" /> },
    { id: "captions", name: "Captions & Hashtags", icon: <FileText className="w-4 h-4" /> },
    { id: "production", name: "Production & Sync", icon: <Hash className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-dark-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl" id="storyboard-tabs-wrapper">
      {/* TABS HEADER BAR */}
      <div className="flex border-b border-white/10 bg-black/45 scrollbar-thin overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-semibold border-b-2 uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "border-brand-pink text-brand-pink bg-black/20"
                : "border-transparent text-white/40 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-6" id="storyboard-tab-content-area">
        
        {/* ==================== TAB 1: STORYBOARD SCENES ==================== */}
        {activeTab === "scenes" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[#E0E0E0] font-display font-medium text-xs sm:text-sm uppercase tracking-widest">
                🎬 Storyboard Sequence ({blueprint.scenes.length} Clips)
              </h3>
              <button
                onClick={handleAddScene}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-pink/5 hover:bg-brand-pink/15 border border-brand-pink/20 text-brand-pink text-xs font-semibold cursor-pointer transition-all uppercase tracking-wider"
                title="Append new scene segment"
              >
                <Plus className="w-3.5 h-3.5" /> Add Scene
              </button>
            </div>

            <div className="grid gap-3 max-h-[500px] overflow-y-auto pr-1">
              {blueprint.scenes.map((scene, idx) => {
                const isActive = idx === activeSceneIndex;
                const isEditing = scene.id === editingSceneId;

                return (
                  <div
                    key={scene.id}
                    onClick={() => onSceneSelected(idx)}
                    className={`p-4 rounded-xl border transition-all relative overflow-hidden backdrop-blur-md cursor-pointer ${
                      isActive
                        ? "bg-dark-bg border-brand-pink/40 shadow-lg shadow-brand-pink/5"
                        : "bg-dark-bg/40 border-white/5 hover:border-white/10 hover:bg-dark-bg/80"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-brand-pink" />
                    )}

                    {isEditing ? (
                      /* Scene Editing Form Layout */
                      <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2">
                          <span className="text-xs font-mono px-2 py-1 bg-black rounded font-bold text-brand-pink flex items-center justify-center">
                            #{scene.sceneNumber}
                          </span>
                          <span className="text-xs text-white/50 uppercase tracking-widest font-mono flex items-center">Editing Scene Settings</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Shot Style</label>
                            <input
                              type="text"
                              value={editShotType}
                              onChange={(e) => setEditShotType(e.target.value)}
                              className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Duration (Sec)</label>
                            <input
                              type="number"
                              min={1}
                              max={10}
                              value={editDuration}
                              onChange={(e) => setEditDuration(Math.max(1, Number(e.target.value)))}
                              className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Action Script Cue</label>
                          <textarea
                            value={editAction}
                            onChange={(e) => setEditAction(e.target.value)}
                            rows={2}
                            className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10 resize-none font-sans"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Text Overlay</label>
                            <input
                              type="text"
                              value={editOverlay}
                              onChange={(e) => setEditOverlay(e.target.value)}
                              className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Mock Image Word</label>
                            <input
                              type="text"
                              value={editImageKeyword}
                              onChange={(e) => setEditImageKeyword(e.target.value)}
                              placeholder="e.g. ice, street, shake"
                              className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[9px] uppercase font-mono tracking-widest font-bold text-white/40">Narrator Voiceover Text</label>
                          <input
                            type="text"
                            value={editVoiceover}
                            onChange={(e) => setEditVoiceover(e.target.value)}
                            className="w-full text-xs bg-dark-bg border border-white/5 rounded p-2 text-[#E0E0E0] mt-1 focus:outline-none focus:border-brand-pink/50 focus:ring-1 focus:ring-brand-pink/10"
                          />
                        </div>

                        <div className="flex items-center gap-2 justify-end pt-1">
                          <button
                            onClick={() => setEditingSceneId(null)}
                            className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded bg-white/5 hover:bg-white/10 text-white/70"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSaveScene(scene.id)}
                            className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded bg-brand-pink hover:bg-white text-black flex items-center gap-1 transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Save Changes
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Scene Standard Overview Display Card */
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded font-bold ${
                              isActive ? "bg-brand-pink text-black" : "bg-white/5 text-white/40"
                            }`}>
                              Scene {scene.sceneNumber}
                            </span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-brand-orange/10 border border-brand-orange/20 text-brand-orange uppercase">
                              {scene.shotType}
                            </span>
                            <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">
                              ⏱️ {scene.durationSeconds}s
                            </span>
                          </div>

                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            {/* Move Up/Down Controls */}
                            <button
                              onClick={(e) => handleMoveSceneInQueue(idx, "up", e)}
                              disabled={idx === 0}
                              className="p-1 rounded bg-black/60 border border-white/5 text-white/40 hover:text-white disabled:opacity-20"
                              title="Move scene up"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => handleMoveSceneInQueue(idx, "down", e)}
                              disabled={idx === blueprint.scenes.length - 1}
                              className="p-1 rounded bg-black/60 border border-white/5 text-white/40 hover:text-white disabled:opacity-20"
                              title="Move scene down"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            
                            <button
                              onClick={() => handleStartEdit(scene)}
                              className="p-1 rounded bg-black/60 hover:bg-white/5 border border-white/5 text-white/40 hover:text-white transition-colors"
                              title="Edit scene properties"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => handleDeleteScene(scene.id, e)}
                              className="p-1 rounded bg-black/65 hover:bg-brand-pink/5 border border-white/5 text-red-500 hover:text-red-400 transition-colors"
                              title="Delete scene"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#E0E0E0] mt-1.5 font-sans leading-relaxed">
                          <strong className="text-[9px] font-mono text-white/30 block uppercase tracking-widest mb-0.5">Visual Scene Cue:</strong>
                          {scene.actionDescription}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-white/5 text-[11px]">
                          <div className="space-y-0.5">
                            <span className="text-white/30 font-mono text-[9px] uppercase tracking-wider">TEXT OVERLAY</span>
                            <div className="font-bold text-brand-pink truncate font-sans uppercase text-[12px]">
                              "{scene.textOverlay}"
                            </div>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-white/30 font-mono text-[9px] uppercase tracking-wider">VOICE OVER NARRATION</span>
                            <div className="text-white/80 truncate font-serif italic">
                              "{scene.voiceoverText || "None Specified"}"
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: AI CLIP PROMPTS ==================== */}
        {activeTab === "prompts" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[#E0E0E0] font-display font-medium text-xs sm:text-sm uppercase tracking-widest">
                🤖 AI Video Generator Prompts
              </h3>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">Sora, Runway Gen-3, Luma Dream Machine</span>
            </div>

            <p className="text-xs leading-relaxed text-white/50 mb-2">
              Feed these hyper-specific 9:16 vertical prompt presets into your chosen AI generator tools
              to produce perfect video files matching the storyboard choreography.
            </p>

            <div className="space-y-3 font-mono">
              {blueprint.aiPrompts.map((promptText, pIdx) => (
                <div
                  key={`prompt-${pIdx}`}
                  className="bg-dark-bg border border-white/5 hover:border-white/10 rounded-xl p-4 transition-all relative group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] uppercase tracking-wider font-bold bg-white/5 border border-white/5 text-brand-pink px-2 py-0.5 rounded">
                      Prompt Cue {pIdx + 1}
                    </span>
                    <button
                      onClick={() => copyToClipboard(promptText, pIdx)}
                      className="flex items-center gap-1.5 px-3 py-1 rounded bg-white text-black hover:bg-brand-pink border-none text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
                      title="Copy prompts text payload"
                    >
                      {copiedIndex === pIdx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Clipboard className="w-3.5 h-3.5" />
                          <span>Copy Clip</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed bg-black/40 p-3 rounded border border-white/[0.02]">
                    {promptText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: CAPTIONS & HASHTAGS ==================== */}
        {activeTab === "captions" && (
          <div className="space-y-6">
            {/* Copy options for Post Captions */}
            <div className="space-y-3">
              <h3 className="text-[#E0E0E0] font-display font-medium text-xs sm:text-sm uppercase tracking-widest">
                📱 Post Captions (Engaging Hook Alternatives)
              </h3>
              
              <div className="grid gap-3">
                {blueprint.captions.map((cap, cIdx) => (
                  <div
                    key={`c-${cIdx}`}
                    className="p-4 bg-dark-bg border border-white/5 rounded-xl hover:border-white/10 transition-all flex flex-col justify-between gap-3"
                  >
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-serif italic">
                      "{cap}"
                    </p>
                    <div className="flex items-center justify-end">
                      <button
                        onClick={() => copyToClipboard(cap, cIdx, true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-pink/5 hover:bg-brand-pink/15 border border-brand-pink/20 text-xs text-brand-pink font-semibold uppercase tracking-wider cursor-pointer transition-all"
                        title="Copy selected caption Text"
                      >
                        <Clipboard className="w-3.5 h-3.5" /> Copy Caption
                      </button>
                    </div>
                  </div>
                ))}
                {copiedText && (
                  <div className="text-center text-xs text-emerald-400 font-mono py-1 animate-pulse">
                     ✔ CAPTION SAVED TO DECK CLIPBOARD!
                  </div>
                )}
              </div>
            </div>

            {/* Structured view of recommended tags */}
            <div className="space-y-3 border-t border-white/5 pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-[#E0E0E0] font-display font-medium text-xs sm:text-sm uppercase tracking-widest">
                  🔥 Trending Target Hashtags
                </h3>
                <button
                  onClick={() => {
                    const hashStr = blueprint.hashtags.map((h) => `#${h}`).join(" ");
                    navigator.clipboard.writeText(hashStr);
                    setCopiedText(true);
                    setTimeout(() => setCopiedText(false), 2000);
                  }}
                  className="text-xs text-white/45 hover:text-white uppercase tracking-wider font-mono flex items-center gap-1"
                >
                  <Clipboard className="w-3 h-3" /> Copy All Tags
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 p-3.5 bg-black/40 border border-white/5 rounded-xl">
                {blueprint.hashtags.map((tag, tIdx) => (
                  <span
                    key={`tag-${tIdx}`}
                    className="text-xs font-mono px-2.5 py-1 bg-brand-pink/5 border border-brand-pink/15 text-brand-pink rounded-md hover:bg-brand-pink/25 hover:bg-brand-pink hover:text-black transition-all text-center"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: PRODUCTION GUIDE ==================== */}
        {activeTab === "production" && (
          <div className="space-y-4 font-sans text-xs sm:text-sm">
            <h3 className="text-[#E0E0E0] font-display font-medium text-xs sm:text-sm uppercase tracking-widest">
              🎬 Director's Notes & Editing Guide
            </h3>
            
            <p className="text-white/40 leading-relaxed uppercase tracking-wider text-[10px]">
              Achieve cinematic precision by mapping your camera settings, timing parameters, and background score adjustments exactly:
            </p>

            <div className="grid gap-3.5 mt-2">
              <div className="p-4 bg-dark-bg border border-white/5 rounded-xl relative overflow-hidden">
                <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-brand-orange mb-2 block">
                  🎨 Color Grading Specs (LUTs Vibe)
                </span>
                <p className="font-semibold text-white/90 text-xs sm:text-sm font-mono">
                  {blueprint.colorGrade}
                </p>
                <span className="text-[10px] text-white/30 block mt-1 leading-relaxed">
                  Apply these parameters in DaVinci Resolve, CapCut, or Premiere in order to bring out product textures.
                </span>
              </div>

              <div className="p-4 bg-dark-bg border border-white/5 rounded-xl relative overflow-hidden">
                <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-brand-pink mb-2 block">
                  🎵 Backing Track & Sync Vibe
                </span>
                <p className="font-semibold text-white/90 text-xs sm:text-sm">
                  {blueprint.musicStyle}
                </p>
                <span className="text-[10px] text-white/30 block mt-1 leading-relaxed">
                  Align key actions (like ice chattering or liquid pouring) explicitly to peak snare hits or beat drop timestamps.
                </span>
              </div>

              <div className="p-4 bg-dark-bg border border-white/5 rounded-xl">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 mb-2 block">
                  ⚙️ Timeline Cutting Guidelines
                </span>
                <ul className="space-y-3 text-xs text-white/70">
                  {blueprint.editingInstructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-brand-pink rounded-full mt-1.5 shrink-0 animate-pulse" />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
