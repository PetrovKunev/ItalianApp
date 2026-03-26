// === Vocabulary Types ===
export interface VocabularyWord {
  id: string;
  italian: string;
  bulgarian: string;
  phonetic: string;
  example: { it: string; bg: string };
  gender?: 'm' | 'f';
  plural?: string;
}

export interface VocabularyTheme {
  id: string;
  titleBG: string;
  titleIT: string;
  level: Level;
  icon: string;
  words: VocabularyWord[];
}

// === Grammar Types ===
export interface GrammarExercise {
  id: string;
  type: 'fill-blank' | 'choose-correct' | 'reorder' | 'conjugation';
  question: string;
  questionBG?: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface GrammarExample {
  it: string;
  bg: string;
  phonetic: string;
}

export interface GrammarLesson {
  id: string;
  titleBG: string;
  titleIT: string;
  level: Level;
  explanationBG: string;
  examples: GrammarExample[];
  exercises: GrammarExercise[];
}

// === Scenario Types ===
export interface ScenarioLine {
  speaker: string;
  textIT: string;
  textBG: string;
  phonetic: string;
  isKeyPhrase?: boolean;
}

export interface ScenarioQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Scenario {
  id: string;
  titleBG: string;
  titleIT: string;
  level: Level;
  icon: string;
  situationBG: string;
  dialogue: ScenarioLine[];
  keyPhrases: { it: string; bg: string; phonetic: string }[];
  quiz: ScenarioQuizQuestion[];
}

// === Conversation Types ===
export interface DialogueNode {
  id: string;
  speaker: 'npc' | 'user';
  textIT: string;
  textBG: string;
  phonetic: string;
  options?: DialogueOption[];
  next?: string;
}

export interface DialogueOption {
  id: string;
  textIT: string;
  textBG: string;
  quality: 'perfect' | 'good' | 'awkward' | 'wrong';
  feedback: string;
  leadsTo: string;
}

export interface Conversation {
  id: string;
  title: string;
  titleBG: string;
  level: Level;
  category: 'daily' | 'work' | 'bureaucracy' | 'social';
  situation: string;
  npcName: string;
  npcRole: string;
  nodes: DialogueNode[];
  keyPhrases: { it: string; bg: string; phonetic: string }[];
}

// === Verb Types ===
export interface VerbConjugation {
  io: string;
  tu: string;
  lui: string;
  noi: string;
  voi: string;
  loro: string;
}

export interface Verb {
  id: string;
  infinitive: string;
  meaningBG: string;
  group: '-are' | '-ere' | '-ire' | 'irregular';
  isIrregular: boolean;
  tenses: Record<string, VerbConjugation>;
  level: Level;
}

// === Reference Types ===
export interface FalseFriend {
  italian: string;
  meaningIT: string;
  looksLike: string;
  actualMeaningBG: string;
}

export interface UsefulPhrase {
  situation: string;
  phrases: { it: string; bg: string; phonetic: string }[];
}

// === Progress Types ===
export type Level = 'A1' | 'A2' | 'B1' | 'B2';

export interface UserProgress {
  currentLevel: Level;
  streak: { current: number; longest: number; lastDate: string };
  dailyGoal: { wordsTarget: number; wordsToday: number; date: string };
  vocabulary: Record<string, {
    mastery: 0 | 1 | 2 | 3 | 4 | 5;
    nextReview: string;
    timesCorrect: number;
    timesIncorrect: number;
  }>;
  grammar: Record<string, {
    completed: boolean;
    bestScore: number;
    attempts: number;
  }>;
  scenarios: Record<string, {
    completed: boolean;
    quizScore: number;
  }>;
  conversations: Record<string, {
    completed: boolean;
    bestQuality: number;
    timesPlayed: number;
  }>;
  verbs: Record<string, {
    mastery: number;
    lastPracticed: string;
  }>;
  totalWordsLearned: number;
  totalLessonsCompleted: number;
}
