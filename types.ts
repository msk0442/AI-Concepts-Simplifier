export interface Slide {
  id: number;
  text: string;
  imagePrompt: string;
  imageData?: string; // Base64 image data
  isLoadingImage?: boolean;
}

export interface StoryConfig {
  concept: string;
  slideCount: number;
}

export interface GenerationStatus {
  step: 'idle' | 'scripting' | 'imaging' | 'complete' | 'error';
  message: string;
  progress: number; // 0 to 100
}
