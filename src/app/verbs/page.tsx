'use client';

import { useState, useEffect, useRef } from 'react';
import { useProgress } from '@/lib/useProgress';
import { recordVerbPractice, speakItalian } from '@/lib/progress';
import { shuffleArray } from '@/lib/srs';
import ProgressBar from '@/components/ProgressBar';
import Confetti from '@/components/Confetti';
import { Verb } from '@/lib/types';
import { allVerbs } from '@/lib/data/verbs';

const tenseLabels: Record<string, string> = {
  presente: 'Сегашно време',
  passato_prossimo: 'Минало свършено',
  imperfetto: 'Минало несвършено',
  futuro: 'Бъдеще време',
  condizionale: 'Условно наклонение',
};

const personLabels = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];
const personKeys = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'] as const;

export default function VerbsPage() {
  const { progress, updateProgress } = useProgress();
  const [selectedVerb, setSelectedVerb] = useState<Verb | null>(null);
  const [mode, setMode] = useState<'browse' | 'drill' | 'speed'>('browse');
  const [showConfetti, setShowConfetti] = useState(false);

  if (!progress) return <div className="p-8 text-center text-gray-400">Зареждане...</div>;

  if (mode === 'drill') {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setMode('browse')} className="text-terracotta font-medium mb-4 hover:underline">
          ← Назад
        </button>
        <DrillMode
          verbs={allVerbs}
          onAnswer={(verbId, correct) => {
            updateProgress(p => recordVerbPractice(p, verbId, correct));
          }}
          onComplete={() => { setShowConfetti(true); setTimeout(() => setShowConfetti(false), 100); }}
        />
        <Confetti show={showConfetti} />
      </div>
    );
  }

  if (mode === 'speed') {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setMode('browse')} className="text-terracotta font-medium mb-4 hover:underline">
          ← Назад
        </button>
        <SpeedRound
          verbs={allVerbs}
          onAnswer={(verbId, correct) => {
            updateProgress(p => recordVerbPractice(p, verbId, correct));
          }}
        />
      </div>
    );
  }

  if (selectedVerb) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setSelectedVerb(null)} className="text-terracotta font-medium mb-4 hover:underline">
          ← Всички глаголи
        </button>
        <VerbDetail verb={selectedVerb} />
      </div>
    );
  }

  // Verb list with drill/speed buttons
  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-2">🔄 Глаголи</h1>
      <p className="text-gray-500 dark:text-dark-muted mb-4">Спрежения и тренировки</p>

      {/* Practice Modes */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => setMode('drill')}
          className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-center active:scale-[0.98]"
        >
          <span className="text-3xl">✏️</span>
          <p className="font-bold mt-2">Тренировка</p>
          <p className="text-xs text-gray-500 dark:text-dark-muted">Спрягай глаголи</p>
        </button>
        <button
          onClick={() => setMode('speed')}
          className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-center active:scale-[0.98]"
        >
          <span className="text-3xl">⚡</span>
          <p className="font-bold mt-2">Бърз рунд</p>
          <p className="text-xs text-gray-500 dark:text-dark-muted">60 секунди</p>
        </button>
      </div>

      {/* Verb Groups */}
      {['-are', '-ere', '-ire', 'irregular'].map(group => {
        const verbs = allVerbs.filter(v => v.group === group);
        if (verbs.length === 0) return null;
        const groupColors: Record<string, string> = {
          '-are': 'bg-terracotta/10 text-terracotta',
          '-ere': 'bg-olive/10 text-olive',
          '-ire': 'bg-navy/10 text-navy dark:text-navy-light',
          irregular: 'bg-warning/10 text-warning',
        };
        return (
          <div key={group} className="mb-6">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className={`px-2 py-1 text-xs font-bold rounded-lg ${groupColors[group]}`}>
                {group === 'irregular' ? 'Неправилни' : group}
              </span>
            </h2>
            <div className="space-y-2">
              {verbs.map(verb => {
                const entry = progress.verbs[verb.id];
                return (
                  <button
                    key={verb.id}
                    onClick={() => setSelectedVerb(verb)}
                    className="w-full bg-white dark:bg-dark-surface rounded-xl p-3 shadow-sm hover:shadow-md transition-all text-left active:scale-[0.98]"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="italian-text font-bold">{verb.infinitive}</span>
                        <span className="text-gray-500 dark:text-dark-muted text-sm ml-2">— {verb.meaningBG}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 bg-cream dark:bg-dark-card rounded-lg">{verb.level}</span>
                        {entry && <span className="text-xs text-olive">★{entry.mastery}</span>}
                      </div>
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

function VerbDetail({ verb }: { verb: Verb }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl italian-text font-bold">{verb.infinitive}</h2>
        <button onClick={() => speakItalian(verb.infinitive)} className="text-xl">🔊</button>
        <span className="text-gray-500 dark:text-dark-muted">— {verb.meaningBG}</span>
      </div>
      <div className="flex gap-2">
        <span className={`px-2 py-1 text-xs font-bold rounded-lg ${
          verb.group === '-are' ? 'bg-terracotta/10 text-terracotta' :
          verb.group === '-ere' ? 'bg-olive/10 text-olive' :
          verb.group === '-ire' ? 'bg-navy/10 text-navy dark:text-navy-light' :
          'bg-warning/10 text-warning'
        }`}>
          {verb.group}
        </span>
        {verb.isIrregular && <span className="px-2 py-1 text-xs bg-error/10 text-error rounded-lg">Неправилен</span>}
      </div>

      {Object.entries(verb.tenses).map(([tense, conj]) => (
        <div key={tense} className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">{tenseLabels[tense] || tense}</h3>
          <div className="grid grid-cols-2 gap-2">
            {personKeys.map((person, i) => (
              <div key={person} className="flex items-center gap-2 bg-cream dark:bg-dark-card rounded-lg p-2">
                <span className="text-xs text-gray-400 dark:text-dark-muted w-12">{personLabels[i]}</span>
                <span className="italian-text font-medium">{conj[person]}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DrillMode({ verbs, onAnswer, onComplete }: {
  verbs: Verb[];
  onAnswer: (verbId: string, correct: boolean) => void;
  onComplete: () => void;
}) {
  const items = shuffleArray(
    verbs.flatMap(v =>
      Object.entries(v.tenses).flatMap(([tense, conj]) =>
        personKeys.map((person, i) => ({
          verb: v,
          tense,
          person,
          personLabel: personLabels[i],
          answer: conj[person],
        }))
      )
    )
  ).slice(0, 10);

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  if (index >= items.length) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🎉</p>
        <h3 className="text-2xl font-bold">{score}/{items.length}</h3>
        <p className="text-gray-500 dark:text-dark-muted">правилни отговора</p>
        <button onClick={onComplete} className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium">
          Готово
        </button>
      </div>
    );
  }

  const item = items[index];

  const check = () => {
    const correct = input.trim().toLowerCase() === item.answer.toLowerCase();
    setResult(correct ? 'correct' : 'wrong');
    if (correct) setScore(s => s + 1);
    onAnswer(item.verb.id, correct);
    setTimeout(() => {
      setResult(null);
      setInput('');
      setIndex(i => i + 1);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <ProgressBar value={index} max={items.length} color="olive" height="h-1" />
      <h3 className="font-bold text-lg">✏️ Спрежение</h3>
      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm text-center">
        <p className="text-sm text-gray-500 dark:text-dark-muted mb-2">
          {tenseLabels[item.tense] || item.tense}
        </p>
        <p className="text-2xl italian-text font-bold mb-1">{item.verb.infinitive}</p>
        <p className="text-gray-500 dark:text-dark-muted mb-4">{item.verb.meaningBG}</p>
        <p className="font-medium mb-4">
          <span className="text-terracotta">{item.personLabel}</span> → ?
        </p>

        <div className="flex gap-2 max-w-sm mx-auto">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && input.trim() && check()}
            placeholder="Напиши спрежението..."
            className={`flex-1 px-4 py-2 rounded-xl border-2 outline-none text-center ${
              result === 'correct' ? 'border-olive bg-olive/10' :
              result === 'wrong' ? 'border-error bg-error/10' :
              'border-cream-dark dark:border-dark-card bg-cream dark:bg-dark-card'
            }`}
            disabled={result !== null}
            autoFocus
          />
          <button
            onClick={check}
            disabled={result !== null || !input.trim()}
            className="bg-terracotta text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
          >
            OK
          </button>
        </div>

        {result === 'wrong' && (
          <p className="text-error text-sm mt-3">
            Правилно: <strong className="italian-text">{item.answer}</strong>
          </p>
        )}
        {result === 'correct' && (
          <p className="text-olive font-medium mt-3">✓ Правилно!</p>
        )}
      </div>
    </div>
  );
}

function SpeedRound({ verbs, onAnswer }: {
  verbs: Verb[];
  onAnswer: (verbId: string, correct: boolean) => void;
}) {
  const items = useRef(
    shuffleArray(
      verbs.filter(v => v.tenses.presente).flatMap(v =>
        personKeys.map((person, i) => ({
          verb: v,
          personLabel: personLabels[i],
          person,
          answer: v.tenses.presente[person],
        }))
      )
    )
  ).current;

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [started, timeLeft]);

  if (!started) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">⚡</p>
        <h3 className="text-xl font-bold">Бърз рунд</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">Спрягай колкото можеш повече глаголи за 60 секунди!</p>
        <button
          onClick={() => setStarted(true)}
          className="mt-6 bg-terracotta text-white px-8 py-3 rounded-xl font-bold text-lg"
        >
          Старт!
        </button>
      </div>
    );
  }

  if (timeLeft <= 0) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">⏱️</p>
        <h3 className="text-3xl font-bold text-terracotta">{score}</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">правилни отговора за 60 секунди</p>
        <button
          onClick={() => { setIndex(0); setScore(0); setTimeLeft(60); setInput(''); }}
          className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium"
        >
          Опитай отново
        </button>
      </div>
    );
  }

  const item = items[index % items.length];

  const check = () => {
    const correct = input.trim().toLowerCase() === item.answer.toLowerCase();
    if (correct) {
      setScore(s => s + 1);
      onAnswer(item.verb.id, true);
    }
    setInput('');
    setIndex(i => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-terracotta">{timeLeft}s</span>
        <span className="text-xl font-bold text-olive">✓ {score}</span>
      </div>
      <ProgressBar value={60 - timeLeft} max={60} color="terracotta" height="h-2" />

      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm text-center">
        <p className="text-2xl italian-text font-bold mb-1">{item.verb.infinitive}</p>
        <p className="font-medium text-terracotta mb-4">{item.personLabel}</p>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && check()}
          className="w-full max-w-xs px-4 py-3 rounded-xl border-2 border-cream-dark dark:border-dark-card bg-cream dark:bg-dark-card outline-none text-center text-lg mx-auto"
          autoFocus
          placeholder="..."
        />
      </div>
    </div>
  );
}
