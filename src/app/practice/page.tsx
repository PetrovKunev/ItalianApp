'use client';

import { useState } from 'react';
import { useProgress } from '@/lib/useProgress';
import { recordConversationComplete, speakItalian } from '@/lib/progress';
import SpeakButton from '@/components/SpeakButton';
import Confetti from '@/components/Confetti';
import { Conversation, DialogueNode, DialogueOption } from '@/lib/types';
import { a1Conversations } from '@/lib/data/a1-conversations';

const allConversations: Conversation[] = [...a1Conversations];

const categoryLabels: Record<string, { icon: string; label: string }> = {
  daily: { icon: '☕', label: 'Ежедневие' },
  work: { icon: '💼', label: 'На работа' },
  bureaucracy: { icon: '🏛️', label: 'Бюрокрация' },
  social: { icon: '🎉', label: 'Социално' },
};

export default function PracticePage() {
  const { progress, updateProgress } = useProgress();
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  if (!progress) return <div className="p-8 text-center text-gray-400">Зареждане...</div>;

  if (selected) {
    return (
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        <button onClick={() => setSelected(null)} className="text-terracotta font-medium mb-4 hover:underline">
          ← Всички разговори
        </button>
        <ConversationPlayer
          conversation={selected}
          onComplete={(quality) => {
            updateProgress(p => recordConversationComplete(p, selected.id, quality));
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 100);
          }}
        />
        <Confetti show={showConfetti} />
      </div>
    );
  }

  // Conversation list
  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-8">
      <h1 className="text-2xl font-bold mb-2">🎯 Практика</h1>
      <p className="text-gray-500 dark:text-dark-muted mb-6">Интерактивни разговори с разклоняващи се пътища</p>

      {['A1', 'A2', 'B1', 'B2'].map(level => {
        const convs = allConversations.filter(c => c.level === level);
        if (convs.length === 0) return null;

        return (
          <div key={level} className="mb-8">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="px-2 py-1 bg-terracotta text-white text-xs font-bold rounded-lg">{level}</span>
            </h2>

            {Object.keys(categoryLabels).map(cat => {
              const catConvs = convs.filter(c => c.category === cat);
              if (catConvs.length === 0) return null;
              const { icon, label } = categoryLabels[cat];
              return (
                <div key={cat} className="mb-4">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-dark-muted mb-2">
                    {icon} {label}
                  </h3>
                  <div className="space-y-2">
                    {catConvs.map(conv => {
                      const entry = progress.conversations[conv.id];
                      return (
                        <button
                          key={conv.id}
                          onClick={() => setSelected(conv)}
                          className="w-full bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left active:scale-[0.98]"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold">{conv.titleBG}</h4>
                              <p className="text-sm italian-text">{conv.title}</p>
                              <p className="text-xs text-gray-400 dark:text-dark-muted mt-1">
                                {conv.npcName} — {conv.npcRole}
                              </p>
                            </div>
                            {entry?.completed && (
                              <div className="text-right">
                                <span className="text-olive font-bold">✓</span>
                                <p className="text-xs text-gray-400 dark:text-dark-muted">
                                  Качество: {entry.bestQuality}%
                                </p>
                              </div>
                            )}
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
      })}
    </div>
  );
}

function ConversationPlayer({ conversation, onComplete }: {
  conversation: Conversation;
  onComplete: (quality: number) => void;
}) {
  const [history, setHistory] = useState<{ node: DialogueNode; chosenOption?: DialogueOption }[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState(conversation.nodes[0]?.id);
  const [showHint, setShowHint] = useState(false);
  const [showTranslation, setShowTranslation] = useState<Record<string, boolean>>({});
  const [totalQuality, setTotalQuality] = useState(0);
  const [choiceCount, setChoiceCount] = useState(0);
  const [done, setDone] = useState(false);

  const nodeMap = new Map(conversation.nodes.map(n => [n.id, n]));
  const currentNode = nodeMap.get(currentNodeId);

  const handleChoice = (option: DialogueOption) => {
    const qualityScore = { perfect: 100, good: 75, awkward: 40, wrong: 10 };
    setTotalQuality(prev => prev + qualityScore[option.quality]);
    setChoiceCount(prev => prev + 1);

    setHistory(prev => [...prev, { node: currentNode!, chosenOption: option }]);

    const nextNode = nodeMap.get(option.leadsTo);
    if (nextNode) {
      setCurrentNodeId(nextNode.id);
      // If the next node is NPC and has a .next, auto-advance to show it
      if (nextNode.speaker === 'npc') {
        setHistory(prev => [...prev, { node: nextNode }]);
        if (nextNode.next) {
          const afterNode = nodeMap.get(nextNode.next);
          if (afterNode) {
            setCurrentNodeId(afterNode.id);
          } else {
            setDone(true);
          }
        } else {
          setDone(true);
        }
      }
    } else {
      setDone(true);
    }
    setShowHint(false);
  };

  if (done) {
    const avgQuality = choiceCount > 0 ? Math.round(totalQuality / choiceCount) : 0;
    return (
      <div className="space-y-4">
        <div className="text-center py-8">
          <p className="text-4xl mb-4">{avgQuality >= 70 ? '🎉' : avgQuality >= 40 ? '👍' : '📚'}</p>
          <h3 className="text-xl font-bold">Разговорът приключи!</h3>
          <p className="text-2xl font-bold text-terracotta mt-2">{avgQuality}%</p>
          <p className="text-gray-500 dark:text-dark-muted text-sm">средно качество на отговорите</p>
        </div>

        {/* Key Phrases */}
        <div className="bg-white dark:bg-dark-surface rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">🔑 Научени фрази</h3>
          <div className="space-y-2">
            {conversation.keyPhrases.map((kp, i) => (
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

        <div className="flex gap-2">
          <button
            onClick={() => {
              setHistory([]);
              setCurrentNodeId(conversation.nodes[0]?.id);
              setTotalQuality(0);
              setChoiceCount(0);
              setDone(false);
            }}
            className="flex-1 bg-white dark:bg-dark-surface border-2 border-terracotta text-terracotta rounded-xl p-3 font-medium"
          >
            🔄 Играй отново
          </button>
          <button
            onClick={() => onComplete(avgQuality)}
            className="flex-1 bg-terracotta text-white rounded-xl p-3 font-medium"
          >
            ✓ Готово
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-navy/10 dark:bg-navy/30 rounded-full flex items-center justify-center text-lg font-bold">
          {conversation.npcName[0]}
        </div>
        <div>
          <h2 className="font-bold">{conversation.titleBG}</h2>
          <p className="text-xs text-gray-500 dark:text-dark-muted">{conversation.npcName} — {conversation.npcRole}</p>
        </div>
      </div>

      <div className="bg-olive/10 dark:bg-olive/20 rounded-xl p-3 text-sm">
        {conversation.situation}
      </div>

      {/* Chat History */}
      <div className="space-y-3 max-h-[40vh] overflow-y-auto">
        {history.map((h, i) => (
          <div key={i}>
            <ChatBubble
              node={h.node}
              npcName={conversation.npcName}
              showTrans={showTranslation[`h-${i}`]}
              onToggleTrans={() => setShowTranslation(prev => ({ ...prev, [`h-${i}`]: !prev[`h-${i}`] }))}
            />
            {h.chosenOption && (
              <div className="flex justify-end mt-1">
                <div className={`max-w-[85%] rounded-2xl p-3 ${
                  h.chosenOption.quality === 'perfect' ? 'bg-olive/10 ring-1 ring-olive' :
                  h.chosenOption.quality === 'good' ? 'bg-sage/10 ring-1 ring-sage' :
                  h.chosenOption.quality === 'awkward' ? 'bg-warning/10 ring-1 ring-warning' :
                  'bg-error/10 ring-1 ring-error'
                }`}>
                  <p className="italian-text text-sm">{h.chosenOption.textIT}</p>
                  <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">{h.chosenOption.textBG}</p>
                  <p className="text-xs mt-1 italic text-gray-400 dark:text-dark-muted">{h.chosenOption.feedback}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Current Node */}
      {currentNode && (
        <div className="animate-slide-up">
          {currentNode.speaker === 'npc' && (
            <ChatBubble
              node={currentNode}
              npcName={conversation.npcName}
              showTrans={showTranslation[currentNode.id]}
              onToggleTrans={() => setShowTranslation(prev => ({ ...prev, [currentNode.id]: !prev[currentNode.id] }))}
            />
          )}

          {currentNode.options && currentNode.options.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium text-gray-500 dark:text-dark-muted">Избери отговор:</p>
              {showHint && (
                <p className="text-xs text-olive bg-olive/10 rounded-lg p-2">
                  💡 Най-добрият отговор е маркиран
                </p>
              )}
              {currentNode.options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleChoice(opt)}
                  className={`w-full p-3 rounded-xl text-left transition-all bg-white dark:bg-dark-surface shadow-sm hover:shadow-md active:scale-[0.98] ${
                    showHint && opt.quality === 'perfect' ? 'ring-2 ring-olive' : ''
                  }`}
                >
                  <p className="italian-text font-medium">{opt.textIT}</p>
                  <p className="text-xs text-gray-400 dark:text-dark-muted mt-1">{opt.textBG}</p>
                </button>
              ))}
              <button
                onClick={() => setShowHint(true)}
                className="text-xs text-terracotta hover:underline"
              >
                💡 Подсказка
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ChatBubble({ node, npcName, showTrans, onToggleTrans }: {
  node: DialogueNode;
  npcName: string;
  showTrans: boolean;
  onToggleTrans: () => void;
}) {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 bg-navy/10 dark:bg-navy/30 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
        {npcName[0]}
      </div>
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-3 shadow-sm max-w-[85%]">
        <div className="flex items-start gap-2">
          <p className="italian-text font-medium">{node.textIT}</p>
          <SpeakButton text={node.textIT} size="sm" />
        </div>
        <button onClick={onToggleTrans} className="text-xs text-terracotta mt-1 hover:underline">
          {showTrans ? 'Скрий' : 'Превод'}
        </button>
        {showTrans && (
          <div className="text-sm mt-1 animate-slide-up">
            <p>{node.textBG}</p>
            <p className="text-xs text-gray-400 dark:text-dark-muted">[{node.phonetic}]</p>
          </div>
        )}
      </div>
    </div>
  );
}
