'use client';

import { useState } from 'react';
import { useProgress } from '@/lib/useProgress';
import { recordWordPractice } from '@/lib/progress';
import { speakItalian } from '@/lib/progress';
import { shuffleArray } from '@/lib/srs';
import { isDueForReview, getMasteryLabel } from '@/lib/srs';
import ProgressBar from '@/components/ProgressBar';
import SpeakButton from '@/components/SpeakButton';
import Confetti from '@/components/Confetti';
import { VocabularyTheme, VocabularyWord } from '@/lib/types';
import { a1Vocabulary } from '@/lib/data/a1-vocabulary';
import { a2Vocabulary } from '@/lib/data/a2-vocabulary';

const allThemes: VocabularyTheme[] = [...a1Vocabulary, ...a2Vocabulary];

type Mode = 'browse' | 'flashcards' | 'match' | 'fill-blank' | 'listening';

export default function VocabularyPage() {
  const { progress, updateProgress } = useProgress();
  const [selectedTheme, setSelectedTheme] = useState<VocabularyTheme | null>(null);
  const [mode, setMode] = useState<Mode>('browse');
  const [showConfetti, setShowConfetti] = useState(false);

  if (!progress) return <Loading />;

  if (selectedTheme && mode !== 'browse') {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button
          onClick={() => setMode('browse')}
          className="text-terracotta font-medium mb-4 hover:underline"
        >
          ← Назад към думите
        </button>
        {mode === 'flashcards' && (
          <FlashcardMode
            words={selectedTheme.words}
            progress={progress}
            onRate={(wordId, correct) => {
              updateProgress(p => recordWordPractice(p, wordId, correct));
            }}
            onComplete={() => {
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 100);
            }}
          />
        )}
        {mode === 'match' && (
          <MatchMode
            words={selectedTheme.words}
            onComplete={(correct) => {
              correct.forEach(wordId => {
                updateProgress(p => recordWordPractice(p, wordId, true));
              });
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 100);
            }}
          />
        )}
        {mode === 'fill-blank' && (
          <FillBlankMode
            words={selectedTheme.words}
            onAnswer={(wordId, correct) => {
              updateProgress(p => recordWordPractice(p, wordId, correct));
            }}
            onComplete={() => {
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 100);
            }}
          />
        )}
        {mode === 'listening' && (
          <ListeningMode
            words={selectedTheme.words}
            onAnswer={(wordId, correct) => {
              updateProgress(p => recordWordPractice(p, wordId, correct));
            }}
            onComplete={() => {
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 100);
            }}
          />
        )}
        <Confetti show={showConfetti} />
      </div>
    );
  }

  if (selectedTheme) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button
          onClick={() => setSelectedTheme(null)}
          className="text-terracotta font-medium mb-4 hover:underline"
        >
          ← Всички теми
        </button>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{selectedTheme.icon}</span>
          <div>
            <h2 className="text-xl font-bold">{selectedTheme.titleBG}</h2>
            <p className="text-sm italian-text">{selectedTheme.titleIT}</p>
          </div>
          <span className="ml-auto px-2 py-1 bg-terracotta/10 text-terracotta text-xs font-bold rounded-lg">
            {selectedTheme.level}
          </span>
        </div>

        {/* Practice Mode Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          <ModeButton icon="🃏" label="Флашкарти" onClick={() => setMode('flashcards')} />
          <ModeButton icon="🔗" label="Свържи двойки" onClick={() => setMode('match')} />
          <ModeButton icon="✏️" label="Попълни празното" onClick={() => setMode('fill-blank')} />
          <ModeButton icon="🎧" label="Слушане" onClick={() => setMode('listening')} />
        </div>

        {/* Word List */}
        <div className="space-y-3">
          {selectedTheme.words.map(word => {
            const vocabEntry = progress.vocabulary[word.id];
            const mastery = vocabEntry ? getMasteryLabel(vocabEntry.mastery) : getMasteryLabel(0);
            const due = vocabEntry ? isDueForReview(vocabEntry.nextReview) : true;

            return (
              <div
                key={word.id}
                className={`bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm ${due ? 'ring-2 ring-terracotta/30' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="italian-text font-bold text-lg">{word.italian}</span>
                      <SpeakButton text={word.italian} size="sm" />
                      <span className={`text-xs font-medium ${mastery.color}`}>{mastery.label}</span>
                    </div>
                    <p className="font-medium mt-1">{word.bulgarian}</p>
                    <p className="text-sm text-gray-400 dark:text-dark-muted">[{word.phonetic}]</p>
                  </div>
                </div>
                <div className="mt-2 text-sm bg-cream dark:bg-dark-card rounded-lg p-2">
                  <p className="italian-text">{word.example.it}</p>
                  <p className="text-gray-600 dark:text-dark-muted">{word.example.bg}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Theme list
  const dueCount = (theme: VocabularyTheme) => {
    return theme.words.filter(w => {
      const entry = progress.vocabulary[w.id];
      return !entry || isDueForReview(entry.nextReview);
    }).length;
  };

  const themeMastery = (theme: VocabularyTheme) => {
    const mastered = theme.words.filter(w => {
      const entry = progress.vocabulary[w.id];
      return entry && entry.mastery >= 3;
    }).length;
    return Math.round((mastered / theme.words.length) * 100);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">📚 Речник</h1>

      {['A1', 'A2', 'B1', 'B2'].map(level => {
        const themes = allThemes.filter(t => t.level === level);
        if (themes.length === 0) return null;
        return (
          <div key={level} className="mb-8">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="px-2 py-1 bg-terracotta text-white text-xs font-bold rounded-lg">
                {level}
              </span>
              {level === 'A1' && 'Основи за оцеляване'}
              {level === 'A2' && 'Ежедневие'}
              {level === 'B1' && 'Социално и функционално'}
              {level === 'B2' && 'Работна среда'}
            </h2>
            <div className="space-y-2">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => { setSelectedTheme(theme); setMode('browse'); }}
                  className="w-full bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{theme.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold truncate">{theme.titleBG}</h3>
                        {dueCount(theme) > 0 && (
                          <span className="text-xs bg-terracotta/10 text-terracotta px-2 py-0.5 rounded-full whitespace-nowrap">
                            {dueCount(theme)} за преговор
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 dark:text-dark-muted italian-text">{theme.titleIT}</p>
                      <div className="mt-2">
                        <ProgressBar value={themeMastery(theme)} color="olive" height="h-1.5" />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-400">{theme.words.length} думи</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <p className="text-gray-400">Зареждане...</p>
    </div>
  );
}

function ModeButton({ icon, label, onClick }: { icon: string; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white dark:bg-dark-surface rounded-xl p-3 shadow-sm hover:shadow-md transition-all text-center active:scale-[0.98]"
    >
      <span className="text-2xl">{icon}</span>
      <p className="text-sm font-medium mt-1">{label}</p>
    </button>
  );
}

// === Flashcard Mode ===
function FlashcardMode({ words, progress: userProgress, onRate, onComplete }: {
  words: VocabularyWord[];
  progress: import('@/lib/types').UserProgress;
  onRate: (wordId: string, correct: boolean) => void;
  onComplete: () => void;
}) {
  const [cards] = useState(() => shuffleArray(words));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  if (done || index >= cards.length) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🎉</p>
        <h3 className="text-xl font-bold">Браво!</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">Прегледа {cards.length} думи</p>
        <button onClick={onComplete} className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium">
          Готово
        </button>
      </div>
    );
  }

  const card = cards[index];

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-gray-500 dark:text-dark-muted">
        <span>Карта {index + 1} от {cards.length}</span>
        <ProgressBar value={index} max={cards.length} color="olive" height="h-1" />
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-md cursor-pointer min-h-[250px] flex flex-col items-center justify-center transition-all hover:shadow-lg"
      >
        {!flipped ? (
          <>
            <p className="italian-text text-3xl font-bold">{card.italian}</p>
            <p className="text-gray-400 dark:text-dark-muted text-sm mt-2">[{card.phonetic}]</p>
            <SpeakButton text={card.italian} size="lg" />
            <p className="text-xs text-gray-400 dark:text-dark-muted mt-4">Натисни за превод</p>
          </>
        ) : (
          <>
            <p className="text-2xl font-bold">{card.bulgarian}</p>
            <div className="mt-4 text-sm bg-cream dark:bg-dark-card rounded-lg p-3 w-full max-w-sm">
              <p className="italian-text">{card.example.it}</p>
              <p className="text-gray-600 dark:text-dark-muted">{card.example.bg}</p>
            </div>
          </>
        )}
      </div>

      {flipped && (
        <div className="flex gap-2 justify-center">
          <RateButton
            label="Не знам"
            color="bg-error text-white"
            onClick={() => { onRate(card.id, false); setFlipped(false); setIndex(i => i + 1); }}
          />
          <RateButton
            label="Трудно"
            color="bg-warning text-white"
            onClick={() => { onRate(card.id, false); setFlipped(false); setIndex(i => i + 1); }}
          />
          <RateButton
            label="Лесно"
            color="bg-olive text-white"
            onClick={() => { onRate(card.id, true); setFlipped(false); setIndex(i => i + 1); if (index + 1 >= cards.length) setDone(true); }}
          />
        </div>
      )}
    </div>
  );
}

function RateButton({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`${color} px-5 py-3 rounded-xl font-medium transition-all active:scale-95`}>
      {label}
    </button>
  );
}

// === Match Pairs Mode ===
function MatchMode({ words, onComplete }: {
  words: VocabularyWord[];
  onComplete: (correctIds: string[]) => void;
}) {
  const subset = shuffleArray(words).slice(0, 6);
  const [italianCards] = useState(() => shuffleArray(subset.map(w => ({ id: w.id, text: w.italian }))));
  const [bulgarianCards] = useState(() => shuffleArray(subset.map(w => ({ id: w.id, text: w.bulgarian }))));
  const [selectedIT, setSelectedIT] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);

  const handleBGClick = (id: string) => {
    if (!selectedIT) return;
    if (selectedIT === id) {
      setMatched(prev => new Set([...prev, id]));
      setSelectedIT(null);
      if (matched.size + 1 === subset.length) {
        onComplete(subset.map(w => w.id));
      }
    } else {
      setWrong(id);
      setTimeout(() => { setWrong(null); setSelectedIT(null); }, 800);
    }
  };

  if (matched.size === subset.length) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🎉</p>
        <h3 className="text-xl font-bold">Отлично!</h3>
        <p className="text-gray-500 dark:text-dark-muted mt-2">Свърза всички двойки!</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="font-bold text-lg mb-4">🔗 Свържи италианската дума с превода</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {italianCards.map(c => (
            <button
              key={c.id}
              disabled={matched.has(c.id)}
              onClick={() => setSelectedIT(c.id)}
              className={`w-full p-3 rounded-xl text-sm font-medium transition-all ${
                matched.has(c.id)
                  ? 'bg-olive/20 text-olive line-through'
                  : selectedIT === c.id
                  ? 'bg-terracotta text-white'
                  : 'bg-white dark:bg-dark-surface shadow-sm hover:shadow-md'
              }`}
            >
              <span className="italian-text">{c.text}</span>
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {bulgarianCards.map(c => (
            <button
              key={c.id}
              disabled={matched.has(c.id)}
              onClick={() => handleBGClick(c.id)}
              className={`w-full p-3 rounded-xl text-sm font-medium transition-all ${
                matched.has(c.id)
                  ? 'bg-olive/20 text-olive line-through'
                  : wrong === c.id
                  ? 'bg-error text-white'
                  : 'bg-white dark:bg-dark-surface shadow-sm hover:shadow-md'
              }`}
            >
              {c.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// === Fill in the Blank Mode ===
function FillBlankMode({ words, onAnswer, onComplete }: {
  words: VocabularyWord[];
  onAnswer: (wordId: string, correct: boolean) => void;
  onComplete: () => void;
}) {
  const subset = shuffleArray(words).slice(0, 8);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);

  if (index >= subset.length) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🎉</p>
        <h3 className="text-xl font-bold">Готово!</h3>
        <button onClick={onComplete} className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium">
          Завърши
        </button>
      </div>
    );
  }

  const word = subset[index];
  const sentence = word.example.it;
  // Replace the italian word in the sentence with blank
  const blank = sentence.replace(new RegExp(word.italian.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___');

  const check = () => {
    const correct = input.trim().toLowerCase() === word.italian.toLowerCase();
    setResult(correct ? 'correct' : 'wrong');
    onAnswer(word.id, correct);
    setTimeout(() => {
      setResult(null);
      setInput('');
      setIndex(i => i + 1);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <ProgressBar value={index} max={subset.length} color="olive" height="h-1" />
      <h3 className="font-bold text-lg">✏️ Попълни липсващата дума</h3>

      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm">
        <p className="text-lg mb-2">{blank}</p>
        <p className="text-sm text-gray-500 dark:text-dark-muted mb-4">{word.example.bg}</p>
        <p className="text-sm text-gray-400 dark:text-dark-muted mb-4">
          Подсказка: {word.bulgarian} [{word.phonetic}]
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && check()}
            placeholder="Напиши на италиански..."
            className={`flex-1 px-4 py-2 rounded-xl border-2 outline-none transition-all ${
              result === 'correct'
                ? 'border-olive bg-olive/10'
                : result === 'wrong'
                ? 'border-error bg-error/10'
                : 'border-cream-dark dark:border-dark-card bg-cream dark:bg-dark-card'
            }`}
            disabled={result !== null}
          />
          <button
            onClick={check}
            disabled={result !== null || !input.trim()}
            className="bg-terracotta text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
          >
            Провери
          </button>
        </div>

        {result === 'wrong' && (
          <p className="text-error text-sm mt-2">
            Правилният отговор: <span className="italian-text font-bold">{word.italian}</span>
          </p>
        )}
        {result === 'correct' && (
          <p className="text-olive text-sm mt-2 font-medium">✓ Правилно!</p>
        )}
      </div>
    </div>
  );
}

// === Listening Mode ===
function ListeningMode({ words, onAnswer, onComplete }: {
  words: VocabularyWord[];
  onAnswer: (wordId: string, correct: boolean) => void;
  onComplete: () => void;
}) {
  const subset = shuffleArray(words).slice(0, 8);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [revealed, setRevealed] = useState(false);

  if (index >= subset.length) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🎧</p>
        <h3 className="text-xl font-bold">Готово!</h3>
        <button onClick={onComplete} className="mt-4 bg-terracotta text-white px-6 py-2 rounded-xl font-medium">
          Завърши
        </button>
      </div>
    );
  }

  const word = subset[index];

  const check = () => {
    const correct = input.trim().toLowerCase() === word.italian.toLowerCase();
    setResult(correct ? 'correct' : 'wrong');
    onAnswer(word.id, correct);
    setRevealed(true);
    setTimeout(() => {
      setResult(null);
      setInput('');
      setRevealed(false);
      setIndex(i => i + 1);
    }, 2000);
  };

  return (
    <div className="space-y-4">
      <ProgressBar value={index} max={subset.length} color="olive" height="h-1" />
      <h3 className="font-bold text-lg">🎧 Чуй и напиши</h3>

      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-sm text-center">
        <button
          onClick={() => speakItalian(word.italian)}
          className="w-20 h-20 rounded-full bg-terracotta/10 dark:bg-terracotta/20 text-terracotta text-3xl flex items-center justify-center mx-auto hover:bg-terracotta/20 transition-all active:scale-95"
        >
          🔊
        </button>
        <p className="text-sm text-gray-400 dark:text-dark-muted mt-3">Натисни за да чуеш думата</p>

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && check()}
            placeholder="Напиши какво чу..."
            className={`flex-1 px-4 py-2 rounded-xl border-2 outline-none transition-all ${
              result === 'correct'
                ? 'border-olive bg-olive/10'
                : result === 'wrong'
                ? 'border-error bg-error/10'
                : 'border-cream-dark dark:border-dark-card bg-cream dark:bg-dark-card'
            }`}
            disabled={result !== null}
          />
          <button
            onClick={check}
            disabled={result !== null || !input.trim()}
            className="bg-terracotta text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50"
          >
            Провери
          </button>
        </div>

        {revealed && (
          <div className="mt-3 animate-slide-up">
            <p className="italian-text font-bold text-lg">{word.italian}</p>
            <p className="text-sm">{word.bulgarian}</p>
          </div>
        )}
      </div>
    </div>
  );
}
