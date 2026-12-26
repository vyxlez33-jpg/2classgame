import React, { useState } from 'react';
import {
  Search,
  Star,
  Sparkles,
  Trophy,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { DETECTIVE_CASES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface DetectiveGameProps {
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const DetectiveGame: React.FC<DetectiveGameProps> = ({
  onFinishGame,
  onBackToMenu,
}) => {
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [isFixed, setIsFixed] = useState(false);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const currentCase = DETECTIVE_CASES[currentCaseIndex];

  const handleInspectWord = (index: number) => {
    if (isFixed) return;
    setSelectedWordIndex(index);
    const wordObj = currentCase.words[index];

    if (wordObj.hasError) {
      eduSound.playStar();
      setIsFixed(true);
      setErrorMsg(null);
      setStars((s) => s + 2);
      setScore((sc) => sc + 20);

      setTimeout(() => {
        if (currentCaseIndex + 1 < DETECTIVE_CASES.length) {
          setCurrentCaseIndex((i) => i + 1);
          setSelectedWordIndex(null);
          setIsFixed(false);
        } else {
          eduSound.playVictory();
          setIsGameOver(true);
          onFinishGame(score + 20, stars + 2);
        }
      }, 2500);
    } else {
      eduSound.playWrong();
      setErrorMsg('Здесь ошибки нет! Это слово написано правильно. Ищи дальше!');
      setTimeout(() => {
        setSelectedWordIndex(null);
        setErrorMsg(null);
      }, 1400);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-purple-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-purple-100 flex items-center justify-center border-4 border-purple-400 animate-bounce">
          <Search className="w-14 h-14 text-purple-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Дело раскрыто, Детектив! 🔍
          </h2>
          <p className="text-slate-600 font-medium">
            Ты нашёл и исправил все коварные ошибки в словах!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200">
            <span className="text-xs text-purple-700 font-bold block uppercase tracking-wider">
              Набрано очков
            </span>
            <span className="text-3xl font-black font-fun text-purple-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <span className="text-xs text-amber-700 font-bold block uppercase tracking-wider">
              Звёзды Детектива
            </span>
            <div className="flex items-center justify-center gap-1.5 text-3xl font-black font-fun text-amber-500 tabular-nums">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
              <span>{stars}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              setCurrentCaseIndex(0);
              setSelectedWordIndex(null);
              setIsFixed(false);
              setScore(0);
              setStars(0);
              setIsGameOver(false);
            }}
            className="flex-1 py-3 px-5 rounded-2xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Играть снова</span>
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
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center justify-between gap-4">
        <button
          onClick={onBackToMenu}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors py-1.5 px-3 rounded-xl hover:bg-slate-100"
        >
          ← Назад к темам
        </button>

        <div className="text-center">
          <span className="text-xs text-purple-600 font-bold block uppercase tracking-wider">
            Дело № {currentCaseIndex + 1} из {DETECTIVE_CASES.length}
          </span>
          <span className="font-fun font-bold text-slate-800 text-sm">
            Детектив грамотности
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Detective Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-purple-200 space-y-6 text-center">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
            <Search className="w-4 h-4" />
            <span>{currentCase.prompt}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Нажми на карточку со словом, в котором допущена ошибка!
          </p>
        </div>

        {/* Word Cards Grid */}
        <div className="grid grid-cols-2 gap-4">
          {currentCase.words.map((wordObj, idx) => {
            const isSelected = selectedWordIndex === idx;
            const isErrorCard = wordObj.hasError;

            let cardStyle =
              'bg-slate-50 border-2 border-slate-200 hover:border-purple-400 text-slate-800 hover:bg-purple-50/50';

            if (isSelected) {
              if (isErrorCard && isFixed) {
                cardStyle = 'bg-emerald-50 border-4 border-emerald-400 scale-105 shadow-xl';
              } else if (!isErrorCard) {
                cardStyle = 'bg-rose-50 border-4 border-rose-300';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleInspectWord(idx)}
                disabled={isFixed}
                className={`p-6 rounded-3xl text-center transition-all transform active:scale-95 shadow-md font-fun font-black text-2xl sm:text-3xl ${cardStyle}`}
              >
                {isErrorCard && isFixed ? (
                  <div className="space-y-1">
                    <span className="line-through text-rose-500 text-lg sm:text-xl block">
                      {wordObj.word}
                    </span>
                    <span className="text-emerald-600 text-2xl sm:text-3xl block animate-bounce">
                      {wordObj.correctedWord} ✓
                    </span>
                  </div>
                ) : (
                  <span>{wordObj.word}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback Rule Card on Success */}
        {isFixed && selectedWordIndex !== null && (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-emerald-800 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 animate-in zoom-in-95">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>{currentCase.words[selectedWordIndex].rule}</span>
          </div>
        )}

        {/* Alert on Wrong Pick */}
        {errorMsg && (
          <div className="p-3 bg-amber-50 border border-amber-300 rounded-2xl text-amber-800 text-xs font-bold flex items-center justify-center gap-2 animate-in fade-in">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
