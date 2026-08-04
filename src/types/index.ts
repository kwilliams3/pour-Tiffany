export type AppScreen = 'landing' | 'question' | 'cinematic' | 'letter' | 'memories';

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  caption: string;
  rotation?: number; // degrees for Polaroid aesthetic
}

export interface ReelItem {
  id: string;
  title: string;
  videoUrl: string;
  caption: string;
}

export interface LoveContentConfig {
  recipientName: string;
  senderName: string;
  landingSubtitle: string;
  questionTitle: string;
  letterTitle: string;
  letterParagraphs: string[];
  signature: string;
  finalDeclarationTitle: string;
  finalDeclarationBody: string;
  musicUrl: string;
  musicTitle: string;
  videoUrl: string;
  videoCaption: string;
  reels?: ReelItem[];
  memories: MemoryItem[];
}

export interface NonButtonResponses {
  text: string;
  movementType?: 'normal' | 'dodge' | 'teleport' | 'shake' | 'rotate';
}
