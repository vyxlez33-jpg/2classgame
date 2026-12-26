import React, { useState } from 'react';
import {
  Star,
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { TopicId, GradeLevel } from '../../types/game';
import { CHEST_GAMES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface TreasureChestsGameProps {
  selectedTopic: TopicId;
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const TreasureChestsGame: React.FC<TreasureChestsGameProps> = ({
  selectedTopic,
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const gameData = React.useMemo(() => {
    if (CHEST_GAMES[selectedTopic]) {
      return CHEST_GAMES[selectedTopic];
    }
    if (gradeLevel === 4 && CHEST_GAMES.spryazhenie) {
      return CHEST_GAMES.spryazhenie;
    }
    if (gradeLevel === 3 && CHEST_GAMES.neproiznosimye) {
      return CHEST_GAMES.neproiznosimye;
    }
    return CHEST_GAMES.shypyashie;
  }, [selectedTopic, gradeLevel]);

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
      }, 1200);
    } else {
      eduSound.playWrong();
      setFeedback({
        correct: false,
        text: `Не в этот сундук! ${currentItem.explanation}`,
      });

      setTimeout(() => {
        setActiveChestAnim(null);
        setFeedback(null);
      }, 1400);
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 flex items-center justify-center border border-emerald-300">
          <Trophy className="w-10 h-10 text-emerald-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Все сокровища разложены! 🏆
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Сортировка выполнена без ошибок ({gradeLevel} класс)!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-200">
            <span className="text-[11px] text-emerald-700 font-bold block uppercase tracking-wider">
              Очки
            </span>
            <span className="text-2xl font-black font-fun text-emerald-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-3 border border-amber-200">
            <span className="text-[11px] text-amber-700 font-bold block uppercase tracking-wider">
              Звёзды
            </span>
            <div className="flex items-center justify-center gap-1 text-2xl font-black font-fun text-amber-500 tabular-nums">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>{stars}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            onClick={() => {
              setItems([...gameData.items].sort(() => Math.random() - 0.5));
              setCurrentIndex(0);
              setScore(0);
              setStars(0);
              setIsFinished(false);
              setFeedback(null);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ещё раз</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
          >
            К темам
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={onBackToMenu}
          className="font-bold text-slate-500 hover:text-slate-800 transition-colors py-1 px-2.5 rounded-lg hover:bg-slate-100"
        >
          ← Назад
        </button>

        <div className="text-center font-bold text-slate-600">
          Слово {currentIndex + 1} из {items.length} · {gradeLevel} класс
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Sorting Arena */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 space-y-6 text-center">
        <div className="space-y-0.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Куда положить это слово?
          </span>
          <p className="text-xs text-slate-600">
            Нажми на правильный сундук, чтобы проверить знание правила
          </p>
        </div>

        {/* Current Word to Sort */}
        {currentItem && (
          <div className="py-2">
            <div className="inline-block bg-slate-50 px-8 py-4 rounded-2xl shadow-sm border-2 border-amber-400">
              <span className="text-3xl sm:text-4xl font-black font-fun text-slate-800 tracking-wide">
                {currentItem.word}
              </span>
            </div>
          </div>
        )}

        {/* Feedback message banner */}
        {feedback && (
          <div
            className={`max-w-md mx-auto p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm animate-in zoom-in-95 ${
              feedback.correct ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
            }`}
          >
            {feedback.correct ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* The Chests */}
        <div className={`grid gap-3 ${gameData.chests.length === 2 ? 'grid-cols-2 max-w-sm mx-auto' : 'grid-cols-1 sm:grid-cols-3'}`}>
          {gameData.chests.map((chest) => {
            const isTargeted = activeChestAnim === chest.id;

            return (
              <button
                key={chest.id}
                onClick={() => handleSelectChest(chest.id)}
                disabled={feedback !== null}
                className={`p-4 rounded-2xl border-2 text-center transition-all transform active:scale-95 group relative ${
                  isTargeted
                    ? 'border-amber-400 bg-amber-50 scale-105 shadow-md'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="text-3xl mb-2">{chest.icon}</div>
                <h4 className="font-fun font-black text-sm text-slate-800 group-hover:text-amber-600 transition-colors">
                  {chest.title}
                </h4>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  {chest.subtitle}
                </span>

                <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-center gap-1 text-[11px] font-bold text-slate-400 group-hover:text-slate-600">
                  <span>Выбрать</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
