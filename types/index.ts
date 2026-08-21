export type ActivityCategory = "colors" | "animals" | "shapes" | "numbers" | "letters" | "matching";

export interface Game {
  id: string;
  title: string;
  subtitle: string;
  category: ActivityCategory;
  emoji: string;
  color: string;
  prompt: string;
  choices: string[];
  answer: string;
  reward: string;
  locked?: boolean;
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  stars: number;
}

export interface Preferences {
  sound: boolean;
  music: boolean;
  guidance: boolean;
  language: "English" | "Spanish";
}

export interface PlayRecord {
  gameId: string;
  completedAt: string;
  score: number;
}
