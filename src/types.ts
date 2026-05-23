export interface StoryboardScene {
  id: string;
  sceneNumber: number;
  shotType: string;
  actionDescription: string;
  textOverlay: string;
  voiceoverText: string;
  durationSeconds: number;
  imageKeyword: string; // Used to search aesthetic images
}

export interface VideoBlueprint {
  title: string;
  ratio: string; // e.g. "9:16"
  colorGrade: string; // e.g. "Warm +10, Saturation +15"
  musicStyle: string; // e.g. "Sinhala Baila Remix (Lo-fi)"
  scenes: StoryboardScene[];
  aiPrompts: string[];
  editingInstructions: string[];
  captions: string[];
  hashtags: string[];
}

export interface GenerationRequest {
  prompt: string;
}
