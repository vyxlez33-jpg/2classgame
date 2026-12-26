import React, { useState } from 'react';
import {
  Package,
  Star,
  Sparkles,
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { TopicId } from '../../types/game';
import { CHEST_GAMES, TOPICS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface TreasureChestsGameProps {
  selectedTopic: TopicId;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const TreasureChestsGame: React.FC<TreasureChestsGameProps> = ({
  selectedTopic,
  onFinishGame,
  onBackToMenu,
}) => {
  // Use chosen topic game or fallback to shypyashie or chasti_rechi
  const gameData =
    CHEST_GAMES[selectedTopic] ||
    (selectedTopic === 'chasti_rechi' ? CHEST_GAMES.chasti_rechi : CHEST_GAMES.shypyashie);

  const [items, setItems] = useState(() =>
    [...gameData.items].sort(() => Math.random() - 0.5)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [score, setScore] = useState(0);
  const [activeChestAnim, setActiveChestAnim] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    text: string;
  } | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentItem = items[currentIndex];

  const handleSelectChest = (chestId: string) => {
    if (feedback !== null || !currentItem) return;

    setActiveChestAnim(chestId);
    const isCorrect = currentItem.targetChestId === chestId;

    if (isCorrect) {
      eduSound.playStar();
      setFeedback({
        correct: true,
        text: `Верно! ${currentItem.explanation}`,
      });
      setStars((prev) => prev + 1);
      setScore((prev) => prev + 15);

      setTimeout(() => {
        setActiveChestAnim(null);
        setFeedback(null);
        if (currentIndex + 1 < items.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          eduSound.playVictory();
          setIsFinished(true);
          onFinishGame(score + 15, stars + 1);
        }
      }, 1300);
    } else {
      eduSound.playWrong();
      setFeedback({
        correct: false,
        text: `Не в этот сундук! Подумай: ${currentItem.explanation}`,
      });

      setTimeout(() => {
        setActiveChestAnim(null);
        setFeedback(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-emerald-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-emerald-100 flex items-center justify-center border-4 border-emerald-400 animate-bounce">
          <Trophy className="w-14 h-14 text-emerald-600" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Все сокровища разложены! 🏆
          </h2>
          <p className="text-slate-600 font-medium">
            Ты великолепно справился с сортировкой слов!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200">
            <span className="text-xs text-emerald-700 font-bold block uppercase tracking-wider">
              Набрано очков
            </span>
            <span className="text-3xl font-black font-fun text-emerald-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <span className="text-xs text-amber-700 font-bold block uppercase tracking-wider">
              Золотые звёзды
            </span>
            <div className="flex items-center justify-center gap-1.5 text-3xl font-black font-fun text-amber-500 tabular-nums">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
              <span>{stars}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              setItems([...gameData.items].sort(() => Math.random() - 0.5));
              setCurrentIndex(0);
              setScore(0);
              setStars(0);
              setIsFinished(false);
              setFeedback(null);
            }}
            className="flex-1 py-3 px-6 rounded-2xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Сыграть ещё</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="flex-1 py-3 px-6 rounded-2xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
          >
            В меню игр
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center justify-between gap-4">
        <button
          onClick={onBackToMenu}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors py-1.5 px-3 rounded-xl hover:bg-slate-100"
        >
          ← Назад к темам
        </button>

        <div className="text-center">
          <span className="text-xs text-slate-400 font-bold block uppercase">
            Слово {currentIndex + 1} из {items.length}
          </span>
          <span className="font-fun font-bold text-slate-700 text-sm">
            Сундуки грамотности
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Sorting Arena */}
      <div className="bg-gradient-to-b from-sky-50 to-indigo-50/50 rounded-3xl p-6 sm:p-8 border-4 border-indigo-100 shadow-xl space-y-8 text-center">
        {/* Instruction Banner */}
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 block">
            Куда положить это слово?
          </span>
          <p className="text-xs sm:text-sm text-slate-600">
            Нажми на правильный сундук, чтобы открыть его и получить звёздочку!
          </p>
        </div>

        {/* Current Word to Sort (Floating Card) */}
        {currentItem && (
          <div className="py-2">
            <div className="inline-block bg-white px-8 py-5 rounded-3xl shadow-xl border-4 border-amber-400 transform transition-transform animate-float">
              <span className="text-3xl sm:text-5xl font-black font-fun text-slate-800 tracking-wide">
                {currentItem.word}
              </span>
            </div>
          </div>
        )}

        {/* Feedback message banner */}
        {feedback && (
          <div
            className={`max-w-md mx-auto p-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md animate-in zoom-in-95 ${
              feedback.correct
                ? 'bg-emerald-500 text-white'
                : 'bg-rose-500 text-white'
            }`}
          >
            {feedback.correct ? (
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* The Chests */}
        <div className={`grid gap-4 sm:gap-6 ${gameData.chests.length === 2 ? 'grid-cols-2 max-w-lg mx-auto' : 'grid-cols-1 sm:grid-cols-3'}`}>
          {gameData.chests.map((chest) => {
            const isTargeted = activeChestAnim === chest.id;

            return (
              <button
                key={chest.id}
                onClick={() => handleSelectChest(chest.id)}
                disabled={feedback !== null}
                className={`p-5 rounded-3xl border-4 text-center transition-all transform active:scale-95 group relative overflow-hidden ${
                  isTargeted
                    ? 'border-amber-400 bg-amber-50 scale-105 shadow-2xl'
                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-xl'
                }`}
              >
                {/* Chest Art / Icon */}
                <div className="w-20 h-20 mx-auto rounded-2xl bg-indigo-50 flex items-center justify-center text-4xl mb-3 shadow-inner border border-indigo-100 group-hover:scale-110 transition-transform">
                  <span>{chest.icon}</span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-fun font-black text-base sm:text-lg text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {chest.title}
                  </h4>
                  <span className="text-xs text-slate-500 block font-medium">
                    {chest.subtitle}
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-center gap-1 text-xs font-bold text-indigo-500">
                  <span>Положить сюда</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
