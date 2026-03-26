'use client';

import { useProgress } from '@/lib/useProgress';
import { getOverallProgress, getLevelProgress } from '@/lib/progress';
import ProgressBar from '@/components/ProgressBar';
import Link from 'next/link';

const sections = [
  { href: '/vocabulary', icon: '📚', title: 'Думи', desc: 'Научи нови думи по теми', color: 'bg-terracotta/10 dark:bg-terracotta/20' },
  { href: '/grammar', icon: '📝', title: 'Граматика', desc: 'Граматични правила и упражнения', color: 'bg-olive/10 dark:bg-olive/20' },
  { href: '/scenarios', icon: '💬', title: 'Диалози', desc: 'Реални ситуации от живота', color: 'bg-navy/10 dark:bg-navy/20' },
  { href: '/practice', icon: '🎯', title: 'Практика', desc: 'Интерактивни разговори', color: 'bg-sage/10 dark:bg-sage/20' },
  { href: '/verbs', icon: '🔄', title: 'Глаголи', desc: 'Спрежения и тренировки', color: 'bg-warning/10 dark:bg-warning/20' },
  { href: '/reference', icon: '📖', title: 'Справочник', desc: 'Бърза справка и шпаргалки', color: 'bg-terracotta-light/10 dark:bg-terracotta-light/20' },
];

const levels = ['A1', 'A2', 'B1', 'B2'] as const;

export default function Dashboard() {
  const { progress } = useProgress();

  if (!progress) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce-in">🇮🇹</div>
          <p className="text-gray-500 dark:text-dark-muted">Зареждане...</p>
        </div>
      </div>
    );
  }

  const overall = getOverallProgress(progress);
  const today = new Date().toISOString().split('T')[0];
  const dailyDone = progress.dailyGoal.date === today ? progress.dailyGoal.wordsToday : 0;

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-6">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-2xl lg:text-3xl font-bold">
          Добре дошъл! 🇮🇹
        </h1>
        <p className="text-gray-500 dark:text-dark-muted mt-1">
          Продължи да учиш италиански — ниво {progress.currentLevel}
        </p>
      </div>

      {/* Overall Progress */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Общ напредък</h2>
          <div className="flex items-center gap-4 text-sm">
            {levels.map((lvl, i) => (
              <span
                key={lvl}
                className={`font-bold ${
                  lvl === progress.currentLevel
                    ? 'text-terracotta text-base'
                    : i < levels.indexOf(progress.currentLevel)
                    ? 'text-olive'
                    : 'text-gray-300 dark:text-dark-muted'
                }`}
              >
                {lvl}
              </span>
            ))}
          </div>
        </div>
        <ProgressBar value={overall} color="terracotta" height="h-3" />
        <div className="mt-3">
          <ProgressBar
            value={getLevelProgress(progress, progress.currentLevel)}
            color="olive"
            label={`Ниво ${progress.currentLevel}`}
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon="🔥" value={progress.streak.current} label="Поредни дни" />
        <StatCard icon="📚" value={progress.totalWordsLearned} label="Научени думи" />
        <StatCard icon="✅" value={progress.totalLessonsCompleted} label="Уроци" />
        <StatCard icon="🎯" value={`${dailyDone}/${progress.dailyGoal.wordsTarget}`} label="Дневна цел" />
      </div>

      {/* Daily Goal */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold flex items-center gap-2">
            🎯 Дневна цел
          </h3>
          <span className="text-sm text-gray-500 dark:text-dark-muted">
            {dailyDone} от {progress.dailyGoal.wordsTarget} думи
          </span>
        </div>
        <ProgressBar
          value={dailyDone}
          max={progress.dailyGoal.wordsTarget}
          color={dailyDone >= progress.dailyGoal.wordsTarget ? 'sage' : 'terracotta'}
          height="h-3"
        />
        {dailyDone >= progress.dailyGoal.wordsTarget && (
          <p className="text-sage-dark text-sm mt-2 font-medium animate-bounce-in">
            🎉 Браво! Изпълни дневната цел!
          </p>
        )}
      </div>

      {/* Continue Learning */}
      <Link
        href="/vocabulary"
        className="block bg-terracotta hover:bg-terracotta-dark text-white rounded-2xl p-5 shadow-md transition-all hover:shadow-lg active:scale-[0.98]"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Продължи да учиш</h3>
            <p className="text-white/80 text-sm mt-1">Следващият урок те чака →</p>
          </div>
          <span className="text-4xl">▶️</span>
        </div>
      </Link>

      {/* Section Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {sections.map(s => (
          <Link
            key={s.href}
            href={s.href}
            className={`${s.color} rounded-2xl p-4 hover:shadow-md transition-all active:scale-[0.98]`}
          >
            <span className="text-3xl">{s.icon}</span>
            <h3 className="font-bold mt-2">{s.title}</h3>
            <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">{s.desc}</p>
          </Link>
        ))}
      </div>

      {/* Streak Motivation */}
      {progress.streak.current > 0 && (
        <div className="text-center p-4 bg-white dark:bg-dark-surface rounded-2xl shadow-sm animate-slide-up">
          <p className="text-2xl mb-1">🔥</p>
          <p className="font-bold text-terracotta">
            {progress.streak.current} {progress.streak.current === 1 ? 'ден' : 'поредни дни'}!
          </p>
          <p className="text-xs text-gray-500 dark:text-dark-muted">
            Най-дълга серия: {progress.streak.longest} дни
          </p>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: string; value: string | number; label: string }) {
  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl p-4 text-center shadow-sm">
      <span className="text-2xl">{icon}</span>
      <p className="font-bold text-xl mt-1 text-navy dark:text-dark-text">{value}</p>
      <p className="text-xs text-gray-500 dark:text-dark-muted">{label}</p>
    </div>
  );
}
