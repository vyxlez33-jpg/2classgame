import React, { useState } from 'react';
import {
  Sparkles,
  Star,
  Trophy,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Footprints,
} from 'lucide-react';
import { BRIDGE_PAIRS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface ForestBridgeGameProps {
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const ForestBridgeGame: React.FC<ForestBridgeGameProps> = ({
  onFinishGame,
  onBackToMenu,
}) => {
  const [pairs] = useState(() =>
    [...BRIDGE_PAIRS].sort(() => Math.random() - 0.5).slice(0, 5)
  );

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFoxCrossing, setIsFoxCrossing] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  // Scramble right side words
  const [shuffledRights] = useState(() =>
    [...pairs].sort(() => Math.random() - 0.5)
  );

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedLeft(id);
    eduSound.playRocket();

    if (selectedRight) {
      checkMatch(id, selectedRight);
    }
  };

  const handleSelectRight = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedRight(id);
    eduSound.playRocket();

    if (selectedLeft) {
      checkMatch(selectedLeft, id);
    }
  };

  const checkMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      // Correct match!
      eduSound.playStar();
      const matchedPair = pairs.find((p) => p.id === leftId);
      const nextMatched = [...matchedIds, leftId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setStars((s) => s + 1);
      setScore((sc) => sc + 15);
      setFeedback(`Правильно! ${matchedPair?.rule}`);

      // Check if all bridge planks are built
      if (nextMatched.length === pairs.length) {
        setIsFoxCrossing(true);
        eduSound.playVictory();
        setTimeout(() => {
          setIsGameOver(true);
          onFinishGame(score + 15, stars + 1);
        }, 2200);
      }
    } else {
      // Wrong match
      eduSound.playWrong();
      setFeedback('Не подходит! Подбирай слово так, чтобы гласный стал ударным!');
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setFeedback(null);
      }, 1200);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-amber-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center border-4 border-amber-400 animate-bounce">
          <Footprints className="w-14 h-14 text-amber-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Мостик построен! 🦊
          </h2>
          <p className="text-slate-600 font-medium">
            Умный Лисёнок перешёл речку благодаря твоим точным проверочным словам!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <span className="text-xs text-amber-700 font-bold block uppercase tracking-wider">
              Набрано очков
            </span>
            <span className="text-3xl font-black font-fun text-amber-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200">
            <span className="text-xs text-emerald-700 font-bold block uppercase tracking-wider">
              Звёзды
            </span>
            <div className="flex items-center justify-center gap-1.5 text-3xl font-black font-fun text-emerald-600 tabular-nums">
              <Star className="w-7 h-7 fill-emerald-400 text-emerald-500" />
              <span>{stars}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              setMatchedIds([]);
              setSelectedLeft(null);
              setSelectedRight(null);
              setScore(0);
              setStars(0);
              setIsFoxCrossing(false);
              setIsGameOver(false);
              setFeedback(null);
            }}
            className="flex-1 py-3 px-5 rounded-2xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Собрать заново</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="flex-1 py-3 px-5 rounded-2xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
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
          <span className="text-xs text-amber-600 font-bold block uppercase tracking-wider">
            Дощечек построено: {matchedIds.length} из {pairs.length}
          </span>
          <span className="font-fun font-bold text-slate-800 text-sm">
            Мостик через речку
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Bridge Arena */}
      <div className="bg-gradient-to-b from-emerald-50 via-sky-100/70 to-emerald-100/60 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-emerald-200 text-center space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 text-white font-fun font-black text-xs sm:text-sm shadow-md">
            <span>🐾 Соедини слово слева с его проверочным словом справа!</span>
          </div>
        </div>

        {/* Feedback message banner */}
        {feedback && (
          <div className="p-3 bg-white border-2 border-emerald-300 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 shadow-md inline-block max-w-md mx-auto animate-in fade-in">
            {feedback}
          </div>
        )}

        {/* Two Banks Split Columns */}
        <div className="grid grid-cols-2 gap-6 sm:gap-12 relative py-4 items-center">
          {/* Left Bank: Words with Doubtful Letters */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
              Левый берег (Проверяемые)
            </span>
            {pairs.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedLeft === pair.id;

              return (
                <button
                  key={pair.id}
                  onClick={() => handleSelectLeft(pair.id)}
                  disabled={isMatched}
                  className={`w-full py-3.5 px-4 rounded-2xl font-fun font-black text-lg sm:text-xl transition-all shadow-md transform active:scale-95 flex items-center justify-between border-3 ${
                    isMatched
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-60'
                      : isSelected
                      ? 'bg-amber-300 border-amber-500 text-slate-900 scale-105 shadow-xl'
                      : 'bg-white border-slate-200 hover:border-emerald-400 text-slate-800'
                  }`}
                >
                  <span>{pair.word}</span>
                  {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </button>
              );
            })}
          </div>

          {/* Right Bank: Check Words */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800 block">
              Правый берег (Проверочные)
            </span>
            {shuffledRights.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedRight === pair.id;

              return (
                <button
                  key={pair.id}
                  onClick={() => handleSelectRight(pair.id)}
                  disabled={isMatched}
                  className={`w-full py-3.5 px-4 rounded-2xl font-fun font-black text-lg sm:text-xl transition-all shadow-md transform active:scale-95 flex items-center justify-between border-3 ${
                    isMatched
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-60'
                      : isSelected
                      ? 'bg-sky-300 border-sky-500 text-slate-900 scale-105 shadow-xl'
                      : 'bg-white border-slate-200 hover:border-sky-400 text-slate-800'
                  }`}
                >
                  <span>{pair.matchWord}</span>
                  {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fox Crossing Visual */}
        <div className="py-2 flex items-center justify-center gap-2">
          <div
            className={`transition-all duration-1000 ${
              isFoxCrossing ? 'translate-x-32 scale-125' : 'translate-x-0'
            }`}
          >
            <span className="text-4xl animate-bounce">🦊</span>
          </div>
        </div>
      </div>
    </div>
  );
};
