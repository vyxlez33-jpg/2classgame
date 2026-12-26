import React, { useState } from 'react';
import {
  Train,
  Star,
  Sparkles,
  Trophy,
  RotateCcw,
  CheckCircle2,
  Undo2,
  HelpCircle,
} from 'lucide-react';
import { SYLLABLE_EXERCISES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SyllableTrainGameProps {
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SyllableTrainGame: React.FC<SyllableTrainGameProps> = ({
  onFinishGame,
  onBackToMenu,
}) => {
  const [exercises] = useState(() =>
    [...SYLLABLE_EXERCISES].sort(() => Math.random() - 0.5).slice(0, 6)
  );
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

    // Check if word is complete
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
        // Shake and reset after short delay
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
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-teal-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-teal-100 flex items-center justify-center border-4 border-teal-400 animate-bounce">
          <Train className="w-14 h-14 text-teal-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Поезд грамотности прибыл! 🚂
          </h2>
          <p className="text-slate-600 font-medium">
            Ты собрал все слова по слогам на высший балл!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-teal-50 rounded-2xl p-4 border border-teal-200">
            <span className="text-xs text-teal-700 font-bold block uppercase tracking-wider">
              Набрано очков
            </span>
            <span className="text-3xl font-black font-fun text-teal-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <span className="text-xs text-amber-700 font-bold block uppercase tracking-wider">
              Звёзды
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
              setCurrentIndex(0);
              setPlacedSyllables([]);
              setAvailableSyllables([...exercises[0].scrambledSyllables]);
              setIsSuccess(false);
              setTrainLeaving(false);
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
          <span className="text-xs text-teal-600 font-bold block uppercase tracking-wider">
            Слово {currentIndex + 1} из {exercises.length}
          </span>
          <span className="font-fun font-bold text-slate-800 text-sm">
            Словесный Поезд
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Train Platform Stage */}
      <div className="bg-gradient-to-b from-sky-100 via-teal-50 to-emerald-50 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-teal-200 text-center space-y-8 overflow-hidden relative">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
            <span className="text-base">{currentExercise.icon}</span>
            <span>Собери слово по слогам: {currentExercise.hint}</span>
          </div>
        </div>

        {/* The Train: Locomotive + Carriages */}
        <div
          className={`py-4 flex items-end justify-center gap-2 sm:gap-3 transition-transform duration-700 ${
            trainLeaving ? '-translate-x-full opacity-50' : 'translate-x-0'
          }`}
        >
          {/* Locomotive */}
          <div className="flex flex-col items-center">
            <div className="w-16 sm:w-20 h-16 sm:h-20 bg-teal-600 rounded-t-3xl border-4 border-teal-700 shadow-md flex items-center justify-center text-white font-fun font-black text-xl relative">
              <span className="text-2xl">🚂</span>
              {/* Smokestack */}
              <div className="absolute -top-3 right-3 w-4 h-4 bg-slate-700 rounded-t-md" />
            </div>
            <div className="flex gap-2 -mt-2">
              <div className="w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-600" />
              <div className="w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-600" />
            </div>
          </div>

          {/* Carriages for Syllables */}
          {currentExercise.syllables.map((_, idx) => {
            const placed = placedSyllables[idx];
            return (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`w-16 sm:w-24 h-16 sm:h-20 rounded-2xl border-4 flex items-center justify-center font-fun font-black text-2xl sm:text-3xl transition-all shadow-md ${
                    placed
                      ? isSuccess
                        ? 'bg-emerald-400 border-emerald-600 text-white animate-bounce'
                        : 'bg-amber-300 border-amber-500 text-slate-900'
                      : 'bg-white/80 border-dashed border-teal-300 text-slate-300'
                  }`}
                >
                  {placed || '?'}
                </div>
                <div className="flex gap-2 -mt-2">
                  <div className="w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-600" />
                  <div className="w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-600" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Train Tracks visual */}
        <div className="w-full h-3 bg-slate-400 rounded-full border-t border-slate-500 shadow-inner -mt-4" />

        {/* Available Syllable Options */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800 block">
            Нажимай на слоги по порядку:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {availableSyllables.map((syl, i) => (
              <button
                key={i}
                onClick={() => handlePickSyllable(syl, i)}
                className="py-3 px-6 rounded-2xl bg-white hover:bg-teal-50 border-3 border-teal-300 hover:border-teal-500 text-slate-800 font-fun font-black text-2xl uppercase tracking-wider shadow-lg hover:shadow-xl transition-all transform active:scale-95"
              >
                {syl}
              </button>
            ))}
          </div>

          {placedSyllables.length > 0 && !isSuccess && (
            <div className="pt-2">
              <button
                onClick={handleUndo}
                className="py-1.5 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-600 text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Отменить последний слог</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
