export type GradeLevel = 2 | 3 | 4;

export type TopicId =
  // 2nd Grade
  | 'shypyashie'
  | 'bezudarnye'
  | 'parnye'
  | 'chasti_rechi'
  | 'slovarnye'
  | 'slogi_perenos'
  | 'myagkiy_znak'
  // 3rd Grade
  | 'neproiznosimye'
  | 'sostav_slova'
  | 'tverdy_myagkiy_znaki'
  | 'padezhi'
  // 4th Grade
  | 'spryazhenie'
  | 'okonchaniya_sush'
  | 'tsya_tsya'
  // Universal
  | 'all';

export type GameModeId =
  | 'rocket'
  | 'chests'
  | 'quiz'
  | 'detective'
  | 'train'
  | 'balloons'
  | 'bridge';

export interface TopicInfo {
  id: TopicId;
  gradeLevel: GradeLevel | 'all';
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
  gradeLevel: GradeLevel;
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
  gradeLevel: GradeLevel;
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
  gradeLevel: GradeLevel;
  fullWord: string;
  syllables: string[];
  scrambledSyllables: string[];
  hint: string;
  icon: string;
}

export interface BalloonPopExercise {
  id: string;
  gradeLevel: GradeLevel;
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
  gradeLevel: GradeLevel;
  word: string;
  matchWord: string;
  rule: string;
}

export interface PlayerProfile {
  name: string;
  stars: number;
  score: number;
  level: number;
  correctAnswersCount: number;
  gamesPlayed: number;
  streak: number;
  completedTopics: Record<string, boolean>;
}
