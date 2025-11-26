export enum TransformationStyle {
  DisneyPixar = 'Disney/Pixar Style',
  Claymation = 'Claymation/Stop-Motion',
  Cyberpunk = 'Futuristic Cyberpunk 3D',
  ToyFigure = 'Vinyl Toy Figure',
  LowPoly = 'Low Poly Game Art',
  Cartoon = 'Classic Cartoon',
  Anime = 'Anime Style 3D',
  ComicBook = 'Comic Book 3D'
}

export interface GeneratedImageResult {
  imageUrl: string;
  style: TransformationStyle;
  timestamp: number;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  progress: number; // 0-100 placeholder for UX
}