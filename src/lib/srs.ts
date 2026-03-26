// Spaced Repetition System
// Intervals in days based on mastery level (0-5)
const SRS_INTERVALS = [0, 1, 3, 7, 14, 30];

export function getNextReviewDate(mastery: number): string {
  const days = SRS_INTERVALS[Math.min(mastery, 5)] || 0;
  const next = new Date(Date.now() + days * 86400000);
  return next.toISOString().split('T')[0];
}

export function isDueForReview(nextReview: string): boolean {
  const today = new Date().toISOString().split('T')[0];
  return nextReview <= today;
}

export function getMasteryLabel(mastery: number): { label: string; color: string } {
  switch (mastery) {
    case 0: return { label: 'Ново', color: 'text-gray-400' };
    case 1: return { label: 'Начинаещ', color: 'text-error' };
    case 2: return { label: 'Познато', color: 'text-warning' };
    case 3: return { label: 'Добро', color: 'text-olive' };
    case 4: return { label: 'Много добро', color: 'text-olive-dark' };
    case 5: return { label: 'Усвоено', color: 'text-sage-dark' };
    default: return { label: 'Ново', color: 'text-gray-400' };
  }
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
