import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, VolumeX, Layers, MonitorPlay } from "lucide-react";
import { StoryboardScene } from "../types";
import { getAestheticImageForKeyword } from "../utils/imageMapper";
import { synth } from "../utils/audioSynth";

interface VerticalPlayerProps {
  scenes: StoryboardScene[];
  activeSceneIndex: number;
  onSceneSelected: (index: number) => void;
  musicStyle?: string;
  colorPreset?: string;
}

export default function VerticalPlayer({
  scenes,
  activeSceneIndex,
  onSceneSelected,
  musicStyle = "Default beat",
}: VerticalPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [elapsed, setElapsed] = useState(0); // Elapsed time in current scene (seconds)
  const timerRef = useRef<any>(null);

  const activeScene = scenes[activeSceneIndex];
  const maxSceneIndex = scenes.length - 1;

  // Handle Play/Pause
  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // Handle volume synth sound
  const toggleAudio = () => {
    if (!isAudioOn) {
      synth.start(musicStyle);
      setIsAudioOn(true);
    } else {
      synth.stop();
      setIsAudioOn(false);
    }
  };

  // Track state cleanup
  useEffect(() => {
    return () => {
      synth.stop();
    };
  }, []);

  // Player ticker loop
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (isPlaying && activeScene) {
      const intervalMs = 100; // Tick every 100ms for smoother progress bar rendering
      timerRef.current = setInterval(() => {
        setElapsed((prev) => {
          const nextVal = prev + 0.1;
          if (nextVal >= activeScene.durationSeconds) {
            // Scene completed, advance to next scene
            if (activeSceneIndex < maxSceneIndex) {
              onSceneSelected(activeSceneIndex + 1);
            } else {
              // Loop back to start
              onSceneSelected(0);
            }
            return 0; // Reset scene timer
          }
          return nextVal;
        });
      }, intervalMs);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, activeSceneIndex, activeScene, maxSceneIndex, onSceneSelected]);

  // Reset elapsed timer whenever the active scene changes
  useEffect(() => {
    setElapsed(0);
  }, [activeSceneIndex]);

  const handleNext = () => {
    if (activeSceneIndex < maxSceneIndex) {
      onSceneSelected(activeSceneIndex + 1);
    } else {
      onSceneSelected(0);
    }
  };

  const handlePrev = () => {
    if (activeSceneIndex > 0) {
      onSceneSelected(activeSceneIndex - 1);
    } else {
      onSceneSelected(maxSceneIndex);
    }
  };

  // Calculate percentage of elapsed time for the current scene's progress bar segment
  const getSegmentProgressWidth = (index: number) => {
    if (index < activeSceneIndex) return "100%";
    if (index > activeSceneIndex) return "0%";
    if (!activeScene) return "0%";
    return `${Math.min(100, (elapsed / activeScene.durationSeconds) * 100)}%`;
  };

  // Map color preset guidelines to simple filters
  const getFilterStyles = () => {
    return "saturate-125 contrast-105 brightness-95 warm-sepia-accent";
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 sm:p-5 bg-dark-card border border-white/10 rounded-3xl shadow-3xl text-[#E0E0E0] max-w-sm mx-auto" id="vertical-simulator-container">
      {/* Dynamic Header */}
      <div className="flex items-center justify-between w-full mb-3 px-1">
        <div className="flex items-center gap-1.5">
          <MonitorPlay className="w-4 h-4 text-brand-pink" />
          <span className="text-xs uppercase font-mono tracking-widest text-white/40">9:16 Mock Live</span>
        </div>
        <div className="text-[10px] font-mono px-2 py-0.5 bg-dark-bg border border-white/10 text-white/60 rounded">
          FPS: 60 (Sim)
        </div>
      </div>

      {/* Vertical 9:16 Container representing smartphone */}
      <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-dark-bg border-4 border-white/10 shadow-2xl group flex flex-col justify-between">
        
        {/* Dynamic Image Backdrop */}
        {activeScene && (
          <img
            src={getAestheticImageForKeyword(activeScene.imageKeyword)}
            alt={activeScene.textOverlay}
            className={`absolute inset-0 w-full h-full object-cover select-none transition-all duration-700 ease-in-out ${getFilterStyles()}`}
          />
        )}

        {/* Ambient Darkened Gradient Mask overlays for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85 pointer-events-none" />

        {/* TOP: Segmented Instagram/Shorts progress bars */}
        <div className="relative z-10 p-3 flex gap-1 w-full">
          {scenes.map((scene, idx) => (
            <div
              key={scene.id}
              onClick={() => onSceneSelected(idx)}
              className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer hover:bg-white/40 transition-colors"
              title={`Jump to Scene ${scene.sceneNumber}`}
            >
              <div
                className="h-full bg-brand-pink transition-all duration-100 ease-linear"
                style={{ width: getSegmentProgressWidth(idx) }}
              />
            </div>
          ))}
        </div>

        {/* TOP INTERACTIVE METADATA OVERLAY */}
        <div className="relative z-10 px-3 py-1 flex items-center justify-between text-[11px] font-medium text-white/90">
          <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 border border-white/5">
            <span className="w-1.5 h-1.5 bg-brand-pink rounded-full animate-ping" />
            Scene {activeSceneIndex + 1}/{scenes.length}
          </span>
          <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full font-mono text-white/70 border border-white/5">
            {activeScene ? `${activeScene.durationSeconds}s` : "0s"}
          </span>
        </div>

        {/* MID/BOTTOM: Interactive Action Prompt helper & High Contrast Text Overlay */}
        <div className="relative z-10 mt-auto p-4 flex flex-col gap-3 w-full text-center">
          
          {/* Real short-form caption/text overlay with viral big text style */}
          {activeScene && (
            <div className="px-2 py-1 transform duration-300 scale-100 hover:scale-105 active:scale-95 cursor-default select-none pointer-events-auto">
              <span className="text-xl sm:text-2xl font-display font-extrabold text-brand-pink tracking-wide block uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.94)] animate-bounce-short font-sans">
                {activeScene.textOverlay}
              </span>
            </div>
          )}

          {/* SCRIPT NARRATION SPEECH BUBBLE */}
          {activeScene && activeScene.voiceoverText && (
            <div className="bg-black/80 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-2 text-xs text-[#E0E0E0] text-left relative overflow-hidden shadow-md">
              <span className="text-[10px] font-mono text-brand-orange block uppercase tracking-wider font-bold mb-1">
                🗣️ Voiceover Speech
              </span>
              <p className="line-clamp-2 italic font-sans text-white/90 leading-relaxed font-serif">
                "{activeScene.voiceoverText}"
              </p>
            </div>
          )}

          {/* SHOT DESCRIPTION ACTION CUE */}
          {activeScene && (
            <div className="bg-[#0F0F0F]/95 backdrop-blur-md border border-white/10 text-white/50 text-[11px] py-2 px-3.5 rounded-lg text-center font-mono">
              <span className="text-[9px] uppercase tracking-[0.2em] text-black font-black bg-brand-pink px-1.5 py-0.5 rounded mr-2 inline-block">
                {activeScene.shotType}
              </span>
              <span className="text-xs text-[#E0E0E0] block text-left mt-1.5 max-h-12 overflow-y-auto font-sans leading-relaxed">
                {activeScene.actionDescription}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Control Buttons (Play, Pause, Audio Synthesizer Toggle) */}
      <div className="w-full mt-4 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1 bg-[#0F0F0F] border border-white/10 rounded-lg p-1">
          <button
            onClick={toggleAudio}
            className={`p-2 rounded-md transition-colors cursor-pointer ${
              isAudioOn
                ? "bg-brand-pink/20 text-brand-pink border border-brand-pink/30"
                : "text-white/40 hover:text-white/80"
            }`}
            title={isAudioOn ? "Mute synth backing music" : "Enable backing music synth"}
          >
            {isAudioOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          
          <div className="text-[10px] pr-2 pl-1 hidden sm:block font-mono max-w-[100px] truncate text-white/40 uppercase tracking-tight">
            {isAudioOn ? "Synth Loop" : "Muted"}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrev}
            className="p-2 sm:p-2.5 rounded-lg bg-[#0F0F0F] hover:bg-white/5 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Previous scene"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlay}
            className="p-3 sm:p-3.5 rounded-full bg-brand-pink hover:bg-white text-black shadow-md shadow-brand-pink/10 active:scale-95 transition-all duration-150 cursor-pointer text-black"
            title={isPlaying ? "Pause preview" : "Play vertical preview"}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-black text-black" /> : <Play className="w-5 h-5 fill-black text-black" />}
          </button>

          <button
            onClick={handleNext}
            className="p-2 sm:p-2.5 rounded-lg bg-[#0F0F0F] hover:bg-white/5 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Next scene"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
