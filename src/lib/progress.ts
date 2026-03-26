'use client';

import { UserProgress, Level } from './types';

const STORAGE_KEY = 'italian-app-progress';

export function getDefaultProgress(): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  return {
    currentLevel: 'A1',
    streak: { current: 0, longest: 0, lastDate: '' },
    dailyGoal: { wordsTarget: 10, wordsToday: 0, date: today },
    vocabulary: {},
    grammar: {},
    scenarios: {},
    conversations: {},
    verbs: {},
    totalWordsLearned: 0,
    totalLessonsCompleted: 0,
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultProgress();
    const progress = JSON.parse(stored) as UserProgress;
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    if (progress.dailyGoal.date !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (progress.streak.lastDate === yesterday) {
        // Streak continues
      } else if (progress.streak.lastDate !== today) {
        progress.streak.current = 0;
      }
      progress.dailyGoal.wordsToday = 0;
      progress.dailyGoal.date = today;
    }
    return progress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage might be full or unavailable
  }
}

export function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  if (progress.streak.lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (progress.streak.lastDate === yesterday) {
      progress.streak.current += 1;
    } else {
      progress.streak.current = 1;
    }
    progress.streak.lastDate = today;
    if (progress.streak.current > progress.streak.longest) {
      progress.streak.longest = progress.streak.current;
    }
  }
  return progress;
}

export function recordWordPractice(
  progress: UserProgress,
  wordId: string,
  correct: boolean
): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  if (!progress.vocabulary[wordId]) {
    progress.vocabulary[wordId] = {
      mastery: 0,
      nextReview: today,
      timesCorrect: 0,
      timesIncorrect: 0,
    };
  }
  const entry = progress.vocabulary[wordId];
  if (correct) {
    entry.timesCorrect += 1;
    if (entry.mastery < 5) {
      entry.mastery = Math.min(5, entry.mastery + 1) as 0 | 1 | 2 | 3 | 4 | 5;
    }
  } else {
    entry.timesIncorrect += 1;
    entry.mastery = Math.max(0, entry.mastery - 1) as 0 | 1 | 2 | 3 | 4 | 5;
  }
  // Update SRS next review
  const intervals = [0, 1, 3, 7, 14, 30];
  const nextDays = intervals[entry.mastery];
  const nextDate = new Date(Date.now() + nextDays * 86400000);
  entry.nextReview = nextDate.toISOString().split('T')[0];

  // Update daily goal
  if (correct && progress.dailyGoal.date === today) {
    progress.dailyGoal.wordsToday += 1;
  }

  // Count total words learned (mastery >= 3)
  progress.totalWordsLearned = Object.values(progress.vocabulary)
    .filter(v => v.mastery >= 3).length;

  return updateStreak(progress);
}

export function recordGrammarScore(
  progress: UserProgress,
  lessonId: string,
  score: number,
  total: number
): UserProgress {
  const pct = Math.round((score / total) * 100);
  if (!progress.grammar[lessonId]) {
    progress.grammar[lessonId] = { completed: false, bestScore: 0, attempts: 0 };
  }
  const entry = progress.grammar[lessonId];
  entry.attempts += 1;
  if (pct > entry.bestScore) entry.bestScore = pct;
  if (pct >= 70) {
    if (!entry.completed) {
      entry.completed = true;
      progress.totalLessonsCompleted += 1;
    }
  }
  return updateStreak(progress);
}

export function recordScenarioComplete(
  progress: UserProgress,
  scenarioId: string,
  quizScore: number
): UserProgress {
  progress.scenarios[scenarioId] = { completed: true, quizScore };
  progress.totalLessonsCompleted += 1;
  return updateStreak(progress);
}

export function recordConversationComplete(
  progress: UserProgress,
  convId: string,
  quality: number
): UserProgress {
  if (!progress.conversations[convId]) {
    progress.conversations[convId] = { completed: false, bestQuality: 0, timesPlayed: 0 };
  }
  const entry = progress.conversations[convId];
  entry.completed = true;
  entry.timesPlayed += 1;
  if (quality > entry.bestQuality) entry.bestQuality = quality;
  return updateStreak(progress);
}

export function recordVerbPractice(
  progress: UserProgress,
  verbId: string,
  correct: boolean
): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  if (!progress.verbs[verbId]) {
    progress.verbs[verbId] = { mastery: 0, lastPracticed: today };
  }
  const entry = progress.verbs[verbId];
  entry.lastPracticed = today;
  if (correct) {
    entry.mastery = Math.min(5, entry.mastery + 1);
  } else {
    entry.mastery = Math.max(0, entry.mastery - 1);
  }
  return updateStreak(progress);
}

export function getLevelProgress(progress: UserProgress, level: Level): number {
  const levelVocab = Object.entries(progress.vocabulary)
    .filter(([key]) => key.startsWith(level.toLowerCase()));
  if (levelVocab.length === 0) return 0;
  const mastered = levelVocab.filter(([, v]) => v.mastery >= 3).length;
  return Math.round((mastered / levelVocab.length) * 100);
}

export function getOverallProgress(progress: UserProgress): number {
  const levels: Level[] = ['A1', 'A2', 'B1', 'B2'];
  const currentIndex = levels.indexOf(progress.currentLevel);
  const baseProgress = currentIndex * 25;
  const levelProg = getLevelProgress(progress, progress.currentLevel);
  return Math.min(100, baseProgress + Math.round(levelProg * 0.25));
}

export function checkLevelUp(progress: UserProgress): Level | null {
  const level = progress.currentLevel;
  const vocabMastered = getLevelProgress(progress, level) >= 80;
  const grammarKeys = Object.entries(progress.grammar)
    .filter(([key]) => key.startsWith(level.toLowerCase()));
  const allGrammarDone = grammarKeys.length > 0 && grammarKeys.every(([, g]) => g.completed);

  if (level === 'B1') {
    const convsCompleted = Object.values(progress.conversations).filter(c => c.completed).length;
    if (vocabMastered && allGrammarDone && convsCompleted >= 5) return 'B2';
  }

  if (vocabMastered && allGrammarDone) {
    const nextMap: Record<string, Level> = { A1: 'A2', A2: 'B1', B1: 'B2' };
    return nextMap[level] || null;
  }
  return null;
}

export function speakItalian(text: string): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'it-IT';
  utterance.rate = 0.85;
  // Try to find an Italian voice
  const voices = window.speechSynthesis.getVoices();
  const italianVoice = voices.find(v => v.lang.startsWith('it'));
  if (italianVoice) utterance.voice = italianVoice;
  window.speechSynthesis.speak(utterance);
}
