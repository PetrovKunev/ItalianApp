'use client';

import { useState } from 'react';
import SpeakButton from '@/components/SpeakButton';
import { allVerbs } from '@/lib/data/verbs';
import { falseFriends, usefulPhrases, pronunciationRules } from '@/lib/data/reference';

type Tab = 'verbs' | 'false-friends' | 'phrases' | 'pronunciation' | 'numbers';

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'verbs', label: 'Глаголи', icon: '🔄' },
  { id: 'false-friends', label: 'Фалшиви приятели', icon: '⚠️' },
  { id: 'phrases', label: 'Полезни фрази', icon: '💬' },
  { id: 'pronunciation', label: 'Произношение', icon: '🗣️' },
  { id: 'numbers', label: 'Числа', icon: '🔢' },
];

const numbers = [
  { n: 1, it: 'uno', bg: 'едно' }, { n: 2, it: 'due', bg: 'две' },
  { n: 3, it: 'tre', bg: 'три' }, { n: 4, it: 'quattro', bg: 'четири' },
  { n: 5, it: 'cinque', bg: 'пет' }, { n: 6, it: 'sei', bg: 'шест' },
  { n: 7, it: 'sette', bg: 'седем' }, { n: 8, it: 'otto', bg: 'осем' },
  { n: 9, it: 'nove', bg: 'девет' }, { n: 10, it: 'dieci', bg: 'десет' },
  { n: 11, it: 'undici', bg: 'единадесет' }, { n: 12, it: 'dodici', bg: 'дванадесет' },
  { n: 13, it: 'tredici', bg: 'тринадесет' }, { n: 14, it: 'quattordici', bg: 'четиринадесет' },
  { n: 15, it: 'quindici', bg: 'петнадесет' }, { n: 16, it: 'sedici', bg: 'шестнадесет' },
  { n: 17, it: 'diciassette', bg: 'седемнадесет' }, { n: 18, it: 'diciotto', bg: 'осемнадесет' },
  { n: 19, it: 'diciannove', bg: 'деветнадесет' }, { n: 20, it: 'venti', bg: 'двадесет' },
  { n: 30, it: 'trenta', bg: 'тридесет' }, { n: 40, it: 'quaranta', bg: 'четиридесет' },
  { n: 50, it: 'cinquanta', bg: 'петдесет' }, { n: 60, it: 'sessanta', bg: 'шестдесет' },
  { n: 70, it: 'settanta', bg: 'седемдесет' }, { n: 80, it: 'ottanta', bg: 'осемдесет' },
  { n: 90, it: 'novanta', bg: 'деветдесет' }, { n: 100, it: 'cento', bg: 'сто' },
  { n: 200, it: 'duecento', bg: 'двеста' }, { n: 500, it: 'cinquecento', bg: 'петстотин' },
  { n: 1000, it: 'mille', bg: 'хиляда' },
];

const ordinals = [
  { it: 'primo', bg: 'първи' }, { it: 'secondo', bg: 'втори' },
  { it: 'terzo', bg: 'трети' }, { it: 'quarto', bg: 'четвърти' },
  { it: 'quinto', bg: 'пети' }, { it: 'sesto', bg: 'шести' },
  { it: 'settimo', bg: 'седми' }, { it: 'ottavo', bg: 'осми' },
  { it: 'nono', bg: 'девети' }, { it: 'decimo', bg: 'десети' },
];

const personLabels = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];
const personKeys = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'] as const;

export default function ReferencePage() {
  const [tab, setTab] = useState<Tab>('phrases');

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-4">📖 Справочник</h1>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              tab === t.id
                ? 'bg-terracotta text-white'
                : 'bg-white dark:bg-dark-surface text-gray-600 dark:text-dark-muted'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {tab === 'verbs' && <VerbsRef />}
      {tab === 'false-friends' && <FalseFriendsRef />}
      {tab === 'phrases' && <PhrasesRef />}
      {tab === 'pronunciation' && <PronunciationRef />}
      {tab === 'numbers' && <NumbersRef />}
    </div>
  );
}

function VerbsRef() {
  const topVerbs = allVerbs.filter(v => v.isIrregular).slice(0, 12);
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 dark:text-dark-muted">Топ неправилни глаголи — сегашно време</p>
      {topVerbs.map(verb => (
        <div key={verb.id} className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="italian-text font-bold text-lg">{verb.infinitive}</span>
            <SpeakButton text={verb.infinitive} size="sm" />
            <span className="text-gray-500 dark:text-dark-muted text-sm">— {verb.meaningBG}</span>
          </div>
          {verb.tenses.presente && (
            <div className="grid grid-cols-3 gap-1 text-sm">
              {personKeys.map((p, i) => (
                <div key={p} className="bg-cream dark:bg-dark-card rounded-lg px-2 py-1">
                  <span className="text-gray-400 dark:text-dark-muted text-xs">{personLabels[i]}</span>{' '}
                  <span className="italian-text font-medium">{verb.tenses.presente[p]}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function FalseFriendsRef() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500 dark:text-dark-muted mb-2">
        Думи, които изглеждат познати, но имат различно значение
      </p>
      {falseFriends.map((ff, i) => (
        <div key={i} className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="italian-text font-bold text-lg">{ff.italian}</span>
            <span className="text-xs bg-warning/10 text-warning px-2 py-1 rounded-lg">⚠️ Внимание</span>
          </div>
          <p className="text-sm mt-1">
            ✓ Означава: <strong>{ff.meaningIT}</strong>
          </p>
          <p className="text-sm text-error">
            ✗ Прилича на: <strong>{ff.looksLike}</strong> — {ff.actualMeaningBG}
          </p>
        </div>
      ))}
    </div>
  );
}

function PhrasesRef() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="space-y-2">
      {usefulPhrases.map((group, i) => (
        <div key={i} className="bg-white dark:bg-dark-surface rounded-xl shadow-sm overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === group.situation ? null : group.situation)}
            className="w-full p-4 text-left font-bold flex items-center justify-between"
          >
            {group.situation}
            <span className="text-gray-400">{expanded === group.situation ? '▲' : '▼'}</span>
          </button>
          {expanded === group.situation && (
            <div className="px-4 pb-4 space-y-2 animate-slide-up">
              {group.phrases.map((ph, j) => (
                <div key={j} className="flex items-center gap-2 bg-cream dark:bg-dark-card rounded-lg p-2">
                  <SpeakButton text={ph.it} size="sm" />
                  <div>
                    <p className="italian-text font-medium text-sm">{ph.it}</p>
                    <p className="text-xs text-gray-500 dark:text-dark-muted">{ph.bg}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PronunciationRef() {
  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-500 dark:text-dark-muted mb-2">
        Как се произнасят италианските букви и комбинации
      </p>
      {pronunciationRules.map((rule, i) => (
        <div key={i} className="bg-white dark:bg-dark-surface rounded-xl p-3 shadow-sm flex items-center gap-3">
          <span className="italian-text font-bold text-lg w-16 text-center">{rule.italian}</span>
          <div className="flex-1">
            <p className="font-medium">{rule.cyrillic}</p>
            <p className="text-xs text-gray-500 dark:text-dark-muted">{rule.rule}</p>
          </div>
          <span className="text-sm italic text-gray-400 dark:text-dark-muted">{rule.example}</span>
        </div>
      ))}
    </div>
  );
}

function NumbersRef() {
  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
        <h3 className="font-bold mb-3">Бройни числителни</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 text-sm">
          {numbers.map(n => (
            <div key={n.n} className="flex items-center gap-2 bg-cream dark:bg-dark-card rounded-lg px-2 py-1">
              <span className="text-gray-400 dark:text-dark-muted w-8 text-right">{n.n}</span>
              <span className="italian-text font-medium">{n.it}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
        <h3 className="font-bold mb-3">Редни числителни</h3>
        <div className="grid grid-cols-2 gap-1 text-sm">
          {ordinals.map(o => (
            <div key={o.it} className="flex items-center gap-2 bg-cream dark:bg-dark-card rounded-lg px-2 py-1">
              <span className="italian-text font-medium">{o.it}</span>
              <span className="text-gray-400 dark:text-dark-muted">— {o.bg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
