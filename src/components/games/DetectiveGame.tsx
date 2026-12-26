import React, { useState } from 'react';
import {
  Search,
  Star,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { GradeLevel } from '../../types/game';
import { DETECTIVE_CASES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface DetectiveGameProps {
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const DetectiveGame: React.FC<DetectiveGameProps> = ({
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const cases = React.useMemo(() => {
    const matched = DETECTIVE_CASES.filter((c) => c.gradeLevel === gradeLevel);
    return matched.length > 0 ? matched : DETECTIVE_CASES;
  }, [gradeLevel]);

  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [isFixed, setIsFixed] = useState(false);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const currentCase = cases[currentCaseIndex] || cases[0];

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
        if (currentCaseIndex + 1 < cases.length) {
          setCurrentCaseIndex((i) => i + 1);
          setSelectedWordIndex(null);
          setIsFixed(false);
        } else {
          eduSound.playVictory();
          setIsGameOver(true);
          onFinishGame(score + 20, stars + 2);
        }
      }, 2200);
    } else {
      eduSound.playWrong();
      setErrorMsg('В этом слове ошибки нет! Ищи дальше!');
      setTimeout(() => {
        setSelectedWordIndex(null);
        setErrorMsg(null);
      }, 1400);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-purple-100 flex items-center justify-center border border-purple-300">
          <Search className="w-10 h-10 text-purple-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Дело раскрыто! 🔍
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Все ошибки в словах {gradeLevel} класса найдены и исправлены!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-purple-50 rounded-2xl p-3 border border-purple-200">
            <span className="text-[11px] text-purple-700 font-bold block uppercase tracking-wider">
              Очки
            </span>
            <span className="text-2xl font-black font-fun text-purple-600 tabular-nums">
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
              setCurrentCaseIndex(0);
              setSelectedWordIndex(null);
              setIsFixed(false);
              setScore(0);
              setStars(0);
              setIsGameOver(false);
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
    <div className="max-w-xl mx-auto space-y-4">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={onBackToMenu}
          className="font-bold text-slate-500 hover:text-slate-800 transition-colors py-1 px-2.5 rounded-lg hover:bg-slate-100"
        >
          ← Назад
        </button>

        <div className="text-center font-bold text-slate-600">
          Задание {currentCaseIndex + 1} из {cases.length} · {gradeLevel} класс
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Detective Table */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 space-y-5 text-center">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold border border-purple-200">
            <Search className="w-3.5 h-3.5" />
            <span>{currentCase.prompt}</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Нажми на карточку со словом, в котором допущена ошибка
          </p>
        </div>

        {/* Word Cards Grid */}
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {currentCase.words.map((wordObj, idx) => {
            const isSelected = selectedWordIndex === idx;
            const isErrorCard = wordObj.hasError;

            let cardStyle =
              'bg-slate-50 border-2 border-slate-200 hover:border-purple-300 text-slate-800';

            if (isSelected) {
              if (isErrorCard && isFixed) {
                cardStyle = 'bg-emerald-50 border-2 border-emerald-400 shadow-sm';
              } else if (!isErrorCard) {
                cardStyle = 'bg-rose-50 border-2 border-rose-300';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleInspectWord(idx)}
                disabled={isFixed}
                className={`p-4 sm:p-5 rounded-2xl text-center transition-all transform active:scale-95 shadow-sm font-fun font-black text-xl sm:text-2xl ${cardStyle}`}
              >
                {isErrorCard && isFixed ? (
                  <div className="space-y-0.5">
                    <span className="line-through text-rose-500 text-sm block">
                      {wordObj.word}
                    </span>
                    <span className="text-emerald-600 block">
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

        {isFixed && selectedWordIndex !== null && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center justify-center gap-2 animate-in zoom-in-95">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{currentCase.words[selectedWordIndex].rule}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs font-semibold flex items-center justify-center gap-2 animate-in fade-in">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
