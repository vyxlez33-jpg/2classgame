import React, { useState } from 'react';
import {
  Train,
  Star,
  Trophy,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { GradeLevel } from '../../types/game';
import { SYLLABLE_EXERCISES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SyllableTrainGameProps {
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SyllableTrainGame: React.FC<SyllableTrainGameProps> = ({
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const exercises = React.useMemo(() => {
    const matched = SYLLABLE_EXERCISES.filter((e) => e.gradeLevel === gradeLevel);
    return matched.length > 0 ? matched : SYLLABLE_EXERCISES;
  }, [gradeLevel]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedSyllables, setPlacedSyllables] = useState<string[]>([]);
  const [availableSyllables, setAvailableSyllables] = useState<string[]>(() =>
    [...exercises[0].scrambledSyllables]
  );
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [trainLeaving, setTrainLeaving] = useState(false);

  const currentExercise = exercises[currentIndex];

  const handlePickSyllable = (syl: string, index: number) => {
    if (isSuccess || trainLeaving) return;

    eduSound.playRocket();
    const nextPlaced = [...placedSyllables, syl];
    const nextAvailable = availableSyllables.filter((_, i) => i !== index);

    setPlacedSyllables(nextPlaced);
    setAvailableSyllables(nextAvailable);

    if (nextPlaced.length === currentExercise.syllables.length) {
      const assembledWord = nextPlaced.join('').toLowerCase();
      const targetWord = currentExercise.syllables.join('').toLowerCase();

      if (assembledWord === targetWord) {
        setIsSuccess(true);
        eduSound.playCorrect();
        setStars((s) => s + 1);
        setScore((sc) => sc + 15);

        setTimeout(() => {
          setTrainLeaving(true);
          setTimeout(() => {
            if (currentIndex + 1 < exercises.length) {
              const nextIdx = currentIndex + 1;
              setCurrentIndex(nextIdx);
              setPlacedSyllables([]);
              setAvailableSyllables([...exercises[nextIdx].scrambledSyllables]);
              setIsSuccess(false);
              setTrainLeaving(false);
            } else {
              eduSound.playVictory();
              setIsGameOver(true);
              onFinishGame(score + 15, stars + 1);
            }
          }, 800);
        }, 1200);
      } else {
        eduSound.playWrong();
        setTimeout(() => {
          setPlacedSyllables([]);
          setAvailableSyllables([...currentExercise.scrambledSyllables]);
        }, 800);
      }
    }
  };

  const handleUndo = () => {
    if (placedSyllables.length === 0 || isSuccess) return;
    const last = placedSyllables[placedSyllables.length - 1];
    setPlacedSyllables((prev) => prev.slice(0, -1));
    setAvailableSyllables((prev) => [...prev, last]);
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-teal-100 flex items-center justify-center border border-teal-300">
          <Train className="w-10 h-10 text-teal-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Поезд слогов прибыл! 🚂
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Все слова {gradeLevel} класса собраны по слогам!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-teal-50 rounded-2xl p-3 border border-teal-200">
            <span className="text-[11px] text-teal-700 font-bold block uppercase tracking-wider">
              Очки
            </span>
            <span className="text-2xl font-black font-fun text-teal-600 tabular-nums">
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
              setCurrentIndex(0);
              setPlacedSyllables([]);
              setAvailableSyllables([...exercises[0].scrambledSyllables]);
              setIsSuccess(false);
              setTrainLeaving(false);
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
          Слово {currentIndex + 1} из {exercises.length} · {gradeLevel} класс
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Train Platform Stage */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 text-center space-y-6 overflow-hidden relative">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold border border-teal-200">
            <span>{currentExercise.icon}</span>
            <span>{currentExercise.hint}</span>
          </div>
        </div>

        {/* The Train: Locomotive + Carriages */}
        <div
          className={`py-3 flex items-end justify-center gap-2 transition-transform duration-700 ${
            trainLeaving ? '-translate-x-full opacity-50' : 'translate-x-0'
          }`}
        >
          {/* Locomotive */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-teal-600 rounded-t-2xl border-2 border-teal-700 shadow-sm flex items-center justify-center text-white text-xl relative">
              <span>🚂</span>
              <div className="absolute -top-2 right-2 w-3 h-3 bg-slate-700 rounded-t-xs" />
            </div>
            <div className="flex gap-1.5 -mt-1.5">
              <div className="w-3.5 h-3.5 rounded-full bg-slate-800" />
              <div className="w-3.5 h-3.5 rounded-full bg-slate-800" />
            </div>
          </div>

          {/* Carriages */}
          {currentExercise.syllables.map((_, idx) => {
            const placed = placedSyllables[idx];
            return (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`w-14 sm:w-20 h-14 sm:h-16 rounded-xl border-2 flex items-center justify-center font-fun font-black text-xl sm:text-2xl transition-all shadow-sm ${
                    placed
                      ? isSuccess
                        ? 'bg-emerald-400 border-emerald-600 text-white'
                        : 'bg-amber-300 border-amber-500 text-slate-900'
                      : 'bg-slate-50 border-dashed border-slate-300 text-slate-300'
                  }`}
                >
                  {placed || '?'}
                </div>
                <div className="flex gap-1.5 -mt-1.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-800" />
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-800" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tracks */}
        <div className="w-full h-2 bg-slate-300 rounded-full -mt-3" />

        {/* Available Syllable Options */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Выбери слоги по порядку:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {availableSyllables.map((syl, i) => (
              <button
                key={i}
                onClick={() => handlePickSyllable(syl, i)}
                className="py-2.5 px-5 rounded-xl bg-slate-50 hover:bg-teal-50 border-2 border-slate-200 hover:border-teal-400 text-slate-800 font-fun font-black text-xl uppercase transition-all transform active:scale-95 shadow-sm"
              >
                {syl}
              </button>
            ))}
          </div>

          {placedSyllables.length > 0 && !isSuccess && (
            <div>
              <button
                onClick={handleUndo}
                className="py-1 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <Undo2 className="w-3 h-3" />
                <span>Отменить слог</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
