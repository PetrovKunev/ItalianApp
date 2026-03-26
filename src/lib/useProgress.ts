'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProgress } from './types';
import { loadProgress, saveProgress } from './progress';

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const updateProgress = useCallback((updater: (p: UserProgress) => UserProgress) => {
    setProgress(prev => {
      if (!prev) return prev;
      const updated = updater({ ...prev });
      saveProgress(updated);
      return updated;
    });
  }, []);

  return { progress, updateProgress };
}
