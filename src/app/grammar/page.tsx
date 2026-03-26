'use client';

import { useState } from 'react';
import { useProgress } from '@/lib/useProgress';
import { recordGrammarScore } from '@/lib/progress';
import ProgressBar from '@/components/ProgressBar';
import SpeakButton from '@/components/SpeakButton';
import Confetti from '@/components/Confetti';
import { GrammarLesson, GrammarExercise } from '@/lib/types';
import { a1Grammar } from '@/lib/data/a1-grammar';
import { a2Grammar } from '@/lib/data/a2-grammar';

const allLessons: GrammarLesson[] = [...a1Grammar, ...a2Grammar];

export default function GrammarPage() {
  const { progress, updateProgress } = useProgress();
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(null);
  const [showExercises, setShowExercises] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  if (!progress) return <div className="p-8 text-center text-gray-400">Зареждане...</div>;

  if (selectedLesson && showExercises) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button
          onClick={() => setShowExercises(false)}
          className="text-terracotta font-medium mb-4 hover:underline"
        >
          ← Назад към урока
        </button>
        <ExerciseMode
          lesson={selectedLesson}
          onComplete={(score, total) => {
            updateProgress(p => recordGrammarScore(p, selectedLesson.id, score, total));
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 100);
          }}
        />
        <Confetti show={showConfetti} />
      </div>
    );
  }

  if (selectedLesson) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button
          onClick={() => setSelectedLesson(null)}
          className="text-terracotta font-medium mb-4 hover:underline"
        >
          ← Всички уроци
        </button>
        <div className="mb-6">
          <h2 className="text-xl font-bold">{selectedLesson.titleBG}</h2>
          <p className="text-sm italian-text">{selectedLesson.titleIT}</p>
          <span className="inline-block mt-1 px-2 py-0.5 bg-terracotta/10 text-terracotta text-xs font-bold rounded-lg">
            {selectedLesson.level}
          </span>
        </div>

        {/* Explanation */}
        <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm mb-6">
          <h3 className="font-bold mb-3">📖 Обяснение</h3>
          <div className="prose prose-sm dark:prose-invert whitespace-pre-line text-sm leading-relaxed">
            {selectedLesson.explanationBG}
          </div>
        </div>

        {/* Examples */}
        <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm mb-6">
          <h3 className="font-bold mb-3">💡 Примери</h3>
          <div className="space-y-3">
            {selectedLesson.examples.map((ex, i) => (
              <div key={i} className="bg-cream dark:bg-dark-card rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <span className="italian-text font-medium">{ex.it}</span>
                  <SpeakButton text={ex.it} size="sm" />
                </div>
                <p className="text-sm mt-1">{ex.bg}</p>
                <p className="text-xs text-gray-400 dark:text-dark-muted">[{ex.phonetic}]</p>
              </div>
            ))}
          </div>
        </div>

        {/* Start Exercises */}
        <button
          onClick={() => setShowExercises(true)}
          className="w-full bg-terracotta hover:bg-terracotta-dark text-white rounded-xl p-4 font-bold text-lg transition-all active:scale-[0.98]"
        >
          ✏️ Започни упражненията ({selectedLesson.exercises.length} въпроса)
        </button>

        {progress.grammar[selectedLesson.id] && (
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-dark-muted">
            Най-добър резултат: {progress.grammar[selectedLesson.id].bestScore}% •
            Опити: {progress.grammar[selectedLesson.id].attempts}
          </div>
        )}
      </div>
    );
  }

  // Lesson list
  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">📝 Граматика</h1>

      {['A1', 'A2', 'B1', 'B2'].map(level => {
        const lessons = allLessons.filter(l => l.level === level);
        if (lessons.length === 0) return null;
        return (
          <div key={level} className="mb-8">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="px-2 py-1 bg-navy text-white text-xs font-bold rounded-lg">{level}</span>
              {level === 'A1' && 'Основна граматика'}
              {level === 'A2' && 'Разширена граматика'}
              {level === 'B1' && 'Средно ниво'}
              {level === 'B2' && 'Напреднала граматика'}
            </h2>
            <div className="space-y-2">
              {lessons.map(lesson => {
                const entry = progress.grammar[lesson.id];
                return (
                  <button
                    key={lesson.id}
                    onClick={() => { setSelectedLesson(lesson); setShowExercises(false); }}
                    className="w-full bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left active:scale-[0.98]"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold">{lesson.titleBG}</h3>
                        <p className="text-sm text-gray-500 dark:text-dark-muted italian-text">{lesson.titleIT}</p>
                      </div>
                      <div className="text-right">
                        {entry?.completed ? (
                          <span className="text-olive font-bold">✓ {entry.bestScore}%</span>
                        ) : entry ? (
                          <span className="text-warning text-sm">В процес</span>
                        ) : (
                          <span className="text-gray-300 dark:text-dark-muted text-sm">Нов</span>
                        )}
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

// === Exercise Mode ===
function ExerciseMode({ lesson, onComplete }: {
  lesson: GrammarLesson;
  onComplete: (score: number, total: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [input, setInput] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const exercises = lesson.exercises;

  if (index >= exercises.length) {
    const pct = Math.round((score / exercises.length) * 100);
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">{pct >= 70 ? '🎉' : '📚'}</p>
        <h3 className="text-2xl font-bold">{pct}%</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">
          {score} от {exercises.length} правилни
        </p>
        <p className="mt-2 font-medium">
          {pct >= 90 ? 'Отлично!' : pct >= 70 ? 'Браво! Урокът е завършен.' : 'Опитай отново за по-добър резултат.'}
        </p>
        <button
          onClick={() => onComplete(score, exercises.length)}
          className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium"
        >
          Готово
        </button>
      </div>
    );
  }

  const ex = exercises[index];

  const check = (answer: string) => {
    const correct = answer.trim().toLowerCase() === ex.correctAnswer.toLowerCase();
    setResult(correct ? 'correct' : 'wrong');
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setResult(null);
      setInput('');
      setSelected(null);
      setIndex(i => i + 1);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <ProgressBar value={index} max={exercises.length} color="navy" height="h-1" />
      <p className="text-sm text-gray-500 dark:text-dark-muted">Въпрос {index + 1} от {exercises.length}</p>

      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm">
        <p className="font-bold text-lg mb-1">{ex.question}</p>
        {ex.questionBG && <p className="text-sm text-gray-500 dark:text-dark-muted mb-4">{ex.questionBG}</p>}

        {(ex.type === 'choose-correct' && ex.options) ? (
          <div className="space-y-2">
            {ex.options.map(opt => (
              <button
                key={opt}
                onClick={() => { setSelected(opt); check(opt); }}
                disabled={result !== null}
                className={`w-full p-3 rounded-xl text-left font-medium transition-all ${
                  result && opt === ex.correctAnswer
                    ? 'bg-olive/20 text-olive border-2 border-olive'
                    : result && selected === opt && opt !== ex.correctAnswer
                    ? 'bg-error/20 text-error border-2 border-error'
                    : selected === opt
                    ? 'bg-terracotta/10 border-2 border-terracotta'
                    : 'bg-cream dark:bg-dark-card hover:bg-cream-dark dark:hover:bg-dark-surface'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && input.trim() && check(input)}
              placeholder="Напиши отговора..."
              className={`flex-1 px-4 py-2 rounded-xl border-2 outline-none ${
                result === 'correct'
                  ? 'border-olive bg-olive/10'
                  : result === 'wrong'
                  ? 'border-error bg-error/10'
                  : 'border-cream-dark dark:border-dark-card bg-cream dark:bg-dark-card'
              }`}
              disabled={result !== null}
            />
            <button
              onClick={() => check(input)}
              disabled={result !== null || !input.trim()}
              className="bg-navy text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
            >
              OK
            </button>
          </div>
        )}

        {result === 'wrong' && (
          <div className="mt-3 text-sm animate-slide-up">
            <p className="text-error">Грешен отговор. Правилно: <strong>{ex.correctAnswer}</strong></p>
            {ex.explanation && <p className="text-gray-500 dark:text-dark-muted mt-1">{ex.explanation}</p>}
          </div>
        )}
        {result === 'correct' && (
          <p className="mt-3 text-olive font-medium animate-slide-up">✓ Правилно!</p>
        )}
      </div>
    </div>
  );
}
