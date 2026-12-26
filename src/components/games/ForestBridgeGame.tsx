import React, { useState } from 'react';
import {
  Star,
  Trophy,
  RotateCcw,
  CheckCircle2,
  Footprints,
} from 'lucide-react';
import { GradeLevel } from '../../types/game';
import { BRIDGE_PAIRS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface ForestBridgeGameProps {
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const ForestBridgeGame: React.FC<ForestBridgeGameProps> = ({
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const pairs = React.useMemo(() => {
    const matched = BRIDGE_PAIRS.filter((p) => p.gradeLevel === gradeLevel);
    return (matched.length > 0 ? matched : BRIDGE_PAIRS).slice(0, 4);
  }, [gradeLevel]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFoxCrossing, setIsFoxCrossing] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const shuffledRights = React.useMemo(() => {
    return [...pairs].sort(() => Math.random() - 0.5);
  }, [pairs]);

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
      eduSound.playStar();
      const matchedPair = pairs.find((p) => p.id === leftId);
      const nextMatched = [...matchedIds, leftId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setStars((s) => s + 1);
      setScore((sc) => sc + 15);
      setFeedback(`Верно! ${matchedPair?.rule}`);

      if (nextMatched.length === pairs.length) {
        setIsFoxCrossing(true);
        eduSound.playVictory();
        setTimeout(() => {
          setIsGameOver(true);
          onFinishGame(score + 15, stars + 1);
        }, 2000);
      }
    } else {
      eduSound.playWrong();
      setFeedback('Не подходит! Проверь правило ещё раз.');
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setFeedback(null);
      }, 1200);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center border border-amber-300">
          <Footprints className="w-10 h-10 text-amber-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Мостик построен! 🐾
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Все пары слов для {gradeLevel} класса соединены верно!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-amber-50 rounded-2xl p-3 border border-amber-200">
            <span className="text-[11px] text-amber-700 font-bold block uppercase tracking-wider">
              Очки
            </span>
            <span className="text-2xl font-black font-fun text-amber-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-200">
            <span className="text-[11px] text-emerald-700 font-bold block uppercase tracking-wider">
              Звёзды
            </span>
            <div className="flex items-center justify-center gap-1 text-2xl font-black font-fun text-emerald-600 tabular-nums">
              <Star className="w-5 h-5 fill-emerald-400 text-emerald-500" />
              <span>{stars}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 pt-1">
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
          Соединено: {matchedIds.length} из {pairs.length} · {gradeLevel} класс
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Bridge Arena */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 text-center space-y-5">
        <div className="space-y-0.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Соедини пары слов
          </span>
          <p className="text-xs text-slate-600">
            Выбери слово слева, затем подходящее проверочное слово справа
          </p>
        </div>

        {feedback && (
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 inline-block max-w-sm mx-auto animate-in fade-in">
            {feedback}
          </div>
        )}

        {/* Two Columns */}
        <div className="grid grid-cols-2 gap-4 sm:gap-8 py-2">
          {/* Left Column */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-400 block">
              Слово
            </span>
            {pairs.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedLeft === pair.id;

              return (
                <button
                  key={pair.id}
                  onClick={() => handleSelectLeft(pair.id)}
                  disabled={isMatched}
                  className={`w-full py-3 px-3.5 rounded-xl font-fun font-bold text-base sm:text-lg transition-all flex items-center justify-between border-2 ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-60'
                      : isSelected
                      ? 'bg-amber-300 border-amber-500 text-slate-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:border-amber-300 text-slate-800'
                  }`}
                >
                  <span className="truncate">{pair.word}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase text-slate-400 block">
              Проверка
            </span>
            {shuffledRights.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedRight === pair.id;

              return (
                <button
                  key={pair.id}
                  onClick={() => handleSelectRight(pair.id)}
                  disabled={isMatched}
                  className={`w-full py-3 px-3.5 rounded-xl font-fun font-bold text-base sm:text-lg transition-all flex items-center justify-between border-2 ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-60'
                      : isSelected
                      ? 'bg-sky-300 border-sky-500 text-slate-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300 text-slate-800'
                  }`}
                >
                  <span className="truncate">{pair.matchWord}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crossing Animation indicator */}
        <div className="pt-2 flex items-center justify-center">
          <div
            className={`transition-all duration-700 ${
              isFoxCrossing ? 'translate-x-20 scale-110' : 'translate-x-0'
            }`}
          >
            <span className="text-3xl">🐾</span>
          </div>
        </div>
      </div>
    </div>
  );
};
