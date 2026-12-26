export type TopicId =
  | 'shypyashie'
  | 'bezudarnye'
  | 'parnye'
  | 'chasti_rechi'
  | 'slovarnye'
  | 'slogi_perenos'
  | 'myagkiy_znak'
  | 'all';

export type GameModeId =
  | 'rocket'
  | 'chests'
  | 'quiz'
  | 'detective'
  | 'train'
  | 'balloons'
  | 'bridge';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface TopicInfo {
  id: TopicId;
  title: string;
  shortTitle: string;
  badge: string;
  iconName: string;
  color: string;
  accentBg: string;
  description: string;
  ruleExplanation: string;
  ruleMnemonic: string;
  examples: string[];
}

export interface WordExercise {
  id: string;
  topicId: TopicId;
  wordWithGap: string;
  correctLetter: string;
  options: string[];
  fullWord: string;
  hint?: string;
  checkWord?: string;
  category?: string;
}

export interface ChestSortItem {
  id: string;
  word: string;
  targetChestId: string;
  explanation: string;
}

export interface ChestDefinition {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  icon: string;
}

export interface DetectiveItem {
  id: string;
  words: {
    word: string;
    hasError: boolean;
    correctedWord?: string;
    rule: string;
  }[];
  prompt: string;
}

export interface SyllableExercise {
  id: string;
  fullWord: string;
  syllables: string[]; // e.g. ["ма", "ши", "на"]
  scrambledSyllables: string[]; // e.g. ["на", "ма", "ши"]
  hint: string;
  icon: string;
}

export interface BalloonPopExercise {
  id: string;
  prompt: string;
  topicId: TopicId;
  balloons: {
    id: string;
    word: string;
    isTarget: boolean;
    explanation: string;
    color: string;
  }[];
}

export interface BridgePair {
  id: string;
  word: string; // e.g. "вода"
  matchWord: string; // e.g. "во́ды"
  rule: string;
}

export interface PlayerProfile {
  name: string;
  avatar: string;
  stars: number;
  score: number;
  level: number;
  correctAnswersCount: number;
  gamesPlayed: number;
  streak: number;
  completedTopics: Record<string, boolean>;
  achievements: string[];
  dailyGoal: {
    targetStars: number;
    currentStars: number;
  };
}
