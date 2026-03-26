'use client';

import { useState } from 'react';
import { useProgress } from '@/lib/useProgress';
import { recordScenarioComplete, speakItalian } from '@/lib/progress';
import SpeakButton from '@/components/SpeakButton';
import Confetti from '@/components/Confetti';
import { Scenario } from '@/lib/types';
import { a1Scenarios } from '@/lib/data/a1-scenarios';
import { a2Scenarios } from '@/lib/data/a2-scenarios';

const allScenarios: Scenario[] = [...a1Scenarios, ...a2Scenarios];

export default function ScenariosPage() {
  const { progress, updateProgress } = useProgress();
  const [selected, setSelected] = useState<Scenario | null>(null);
  const [phase, setPhase] = useState<'dialogue' | 'quiz'>('dialogue');
  const [showConfetti, setShowConfetti] = useState(false);

  if (!progress) return <div className="p-8 text-center text-gray-400">Зареждане...</div>;

  if (selected && phase === 'quiz') {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setPhase('dialogue')} className="text-terracotta font-medium mb-4 hover:underline">
          ← Назад към диалога
        </button>
        <QuizMode
          scenario={selected}
          onComplete={(score) => {
            updateProgress(p => recordScenarioComplete(p, selected.id, score));
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 100);
          }}
        />
        <Confetti show={showConfetti} />
      </div>
    );
  }

  if (selected) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setSelected(null)} className="text-terracotta font-medium mb-4 hover:underline">
          ← Всички диалози
        </button>
        <DialogueView
          scenario={selected}
          onStartQuiz={() => setPhase('quiz')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">💬 Диалози</h1>

      {['A1', 'A2', 'B1', 'B2'].map(level => {
        const scenarios = allScenarios.filter(s => s.level === level);
        if (scenarios.length === 0) return null;
        return (
          <div key={level} className="mb-8">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="px-2 py-1 bg-olive text-white text-xs font-bold rounded-lg">{level}</span>
            </h2>
            <div className="space-y-2">
              {scenarios.map(s => {
                const done = progress.scenarios[s.id]?.completed;
                return (
                  <button
                    key={s.id}
                    onClick={() => { setSelected(s); setPhase('dialogue'); }}
                    className="w-full bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{s.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-bold">{s.titleBG}</h3>
                        <p className="text-sm text-gray-500 dark:text-dark-muted italian-text">{s.titleIT}</p>
                      </div>
                      {done && <span className="text-olive font-bold">✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DialogueView({ scenario, onStartQuiz }: { scenario: Scenario; onStartQuiz: () => void }) {
  const [showTranslation, setShowTranslation] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{scenario.icon}</span>
        <div>
          <h2 className="text-xl font-bold">{scenario.titleBG}</h2>
          <p className="text-sm italian-text">{scenario.titleIT}</p>
        </div>
      </div>

      <div className="bg-olive/10 dark:bg-olive/20 rounded-xl p-4 text-sm">
        <p className="font-medium">📍 Ситуация:</p>
        <p>{scenario.situationBG}</p>
      </div>

      <div className="space-y-3">
        {scenario.dialogue.map((line, i) => (
          <div key={i} className={`flex gap-3 ${line.speaker === 'Cliente' || line.speaker === 'Tu' ? 'flex-row-reverse' : ''}`}>
            <div
              className={`max-w-[85%] rounded-2xl p-3 ${
                line.speaker === 'Cliente' || line.speaker === 'Tu'
                  ? 'bg-terracotta/10 dark:bg-terracotta/20'
                  : 'bg-white dark:bg-dark-surface shadow-sm'
              } ${line.isKeyPhrase ? 'ring-2 ring-olive/30' : ''}`}
            >
              <p className="text-xs font-bold text-gray-400 dark:text-dark-muted mb-1">{line.speaker}</p>
              <div className="flex items-start gap-2">
                <p className="italian-text font-medium">{line.textIT}</p>
                <SpeakButton text={line.textIT} size="sm" />
              </div>
              <button
                onClick={() => setShowTranslation(prev => ({ ...prev, [i]: !prev[i] }))}
                className="text-xs text-terracotta mt-1 hover:underline"
              >
                {showTranslation[i] ? 'Скрий превод' : 'Покажи превод'}
              </button>
              {showTranslation[i] && (
                <div className="mt-1 text-sm animate-slide-up">
                  <p>{line.textBG}</p>
                  <p className="text-xs text-gray-400 dark:text-dark-muted">[{line.phonetic}]</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Key Phrases */}
      <div className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
        <h3 className="font-bold mb-3">🔑 Ключови фрази</h3>
        <div className="space-y-2">
          {scenario.keyPhrases.map((kp, i) => (
            <div key={i} className="flex items-center gap-2 bg-cream dark:bg-dark-card rounded-lg p-2">
              <SpeakButton text={kp.it} size="sm" />
              <div>
                <span className="italian-text font-medium text-sm">{kp.it}</span>
                <span className="text-gray-500 dark:text-dark-muted text-sm ml-2">— {kp.bg}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onStartQuiz}
        className="w-full bg-navy text-white rounded-xl p-4 font-bold transition-all hover:bg-navy-light active:scale-[0.98]"
      >
        📋 Тест за разбиране ({scenario.quiz.length} въпроса)
      </button>
    </div>
  );
}

function QuizMode({ scenario, onComplete }: { scenario: Scenario; onComplete: (score: number) => void }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);

  if (index >= scenario.quiz.length) {
    const pct = Math.round((score / scenario.quiz.length) * 100);
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">{pct >= 70 ? '🎉' : '📚'}</p>
        <h3 className="text-2xl font-bold">{pct}%</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">{score} от {scenario.quiz.length} правилни</p>
        <button onClick={() => onComplete(pct)} className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium">
          Готово
        </button>
      </div>
    );
  }

  const q = scenario.quiz[index];

  const check = (optIndex: number) => {
    setSelected(optIndex);
    const correct = optIndex === q.correctIndex;
    setResult(correct ? 'correct' : 'wrong');
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setResult(null);
      setSelected(null);
      setIndex(i => i + 1);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 dark:text-dark-muted">Въпрос {index + 1} от {scenario.quiz.length}</p>
      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm">
        <p className="font-bold text-lg mb-4">{q.question}</p>
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => check(i)}
              disabled={result !== null}
              className={`w-full p-3 rounded-xl text-left transition-all ${
                result && i === q.correctIndex
                  ? 'bg-olive/20 text-olive border-2 border-olive'
                  : result && selected === i
                  ? 'bg-error/20 text-error border-2 border-error'
                  : 'bg-cream dark:bg-dark-card hover:bg-cream-dark dark:hover:bg-dark-surface'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
