export type DimensionKey = 'activity' | 'social' | 'creativity' | 'challenge';

export interface Choice {
  text: string;
  scores: Partial<Record<DimensionKey, number>>;
}

export interface Question {
  id: number;
  text: string;
  emoji: string;
  choices: Choice[];
}

export interface Game {
  title: string;
  genre: string;
  description: string;
  platform: string;
}

export interface Hobby {
  name: string;
  emoji: string;
  description: string;
  games?: Game[];
}

export interface PersonalityType {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string;
  traits: string[];
  hobbies: Hobby[];
}

export interface DimensionScores {
  activity: number;
  social: number;
  creativity: number;
  challenge: number;
}
