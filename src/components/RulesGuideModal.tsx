import React, { useState } from 'react';
import { X, BookOpen, Sparkles, Check, Bookmark } from 'lucide-react';
import { TOPICS } from '../data/russianCurriculum';
import { TopicId, GradeLevel } from '../types/game';

interface RulesGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: TopicId;
  gradeLevel: GradeLevel;
}

export const RulesGuideModal: React.FC<RulesGuideModalProps> = ({
  isOpen,
  onClose,
  initialTopic = 'shypyashie',
  gradeLevel,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>(initialTopic);

  if (!isOpen) return null;

  const gradeTopics = TOPICS.filter(
    (t) => t.id !== 'all' && (t.gradeLevel === gradeLevel || t.gradeLevel === 'all')
  );

  const currentTopic =
    gradeTopics.find((t) => t.id === selectedTopicId) ||
    gradeTopics[0] ||
    TOPICS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 p-5 flex items-center justify-between text-slate-900 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/90 flex items-center justify-center shadow-md">
              <BookOpen className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="font-fun font-black text-xl text-slate-900">
                Шпаргалка правил: {gradeLevel} класс 📖
              </h3>
              <p className="text-xs text-slate-800 font-bold">
                Всё самое главное по программе начальной школы в наглядных схемах
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/80 hover:bg-white text-slate-800 transition-colors shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Topic Selector Tabs */}
        <div className="p-3 bg-amber-50/50 border-b border-amber-100 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
          {gradeTopics.map((topic) => {
            const isActive = currentTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`py-2 px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-400 text-slate-900 shadow-md font-black scale-105'
                    : 'bg-white text-slate-600 hover:bg-amber-100/70 border border-amber-200'
                }`}
              >
                {topic.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Rule Details Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              {currentTopic.badge}
            </div>
            <h2 className="text-2xl font-fun font-black text-slate-800">
              {currentTopic.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {currentTopic.ruleExplanation}
            </p>
          </div>

          {/* Golden Mnemonic Rule Box */}
          <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 p-5 rounded-2xl border-2 border-amber-300 shadow-inner space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-amber-800 uppercase tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Главное правило для отличника</span>
            </div>
            <p className="text-lg sm:text-xl font-fun font-black text-amber-900">
              «{currentTopic.ruleMnemonic}»
            </p>
          </div>

          {/* Examples Grid */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Примеры для запоминания:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {currentTopic.examples.map((ex, i) => (
                <div
                  key={i}
                  className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-center font-fun font-bold text-base text-slate-800 shadow-sm"
                >
                  {ex}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="py-2.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 font-fun font-black text-slate-900 text-sm shadow-md transition-all"
          >
            Понятно, идём играть!
          </button>
        </div>
      </div>
    </div>
  );
};
