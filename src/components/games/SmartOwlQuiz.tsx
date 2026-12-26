import React, { useState } from 'react';
import {
  Heart,
  Star,
  Trophy,
  RotateCcw,
  HelpCircle,
} from 'lucide-react';
import { TopicId, GradeLevel } from '../../types/game';
import { WORD_EXERCISES } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SmartOwlQuizProps {
  selectedTopic: TopicId;
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SmartOwlQuiz: React.FC<SmartOwlQuizProps> = ({
  selectedTopic,
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const quizPool = React.useMemo(() => {
    let pool = WORD_EXERCISES.filter((w) => {
      const matchGrade = w.gradeLevel === gradeLevel;
      const matchTopic = selectedTopic === 'all' || w.topicId === selectedTopic;
      return matchGrade && matchTopic;
    });

    if (pool.length === 0) {
      pool = WORD_EXERCISES.filter((w) => w.gradeLevel === gradeLevel);
    }
    if (pool.length === 0) {
      pool = WORD_EXERCISES;
    }

    return [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
  }, [selectedTopic, gradeLevel]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentItem = quizPool[currentIndex] || quizPool[0];

  const handleSelectOption = (opt: string) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(opt);

    const correct = opt.toLowerCase() === currentItem.correctLetter.toLowerCase();

    if (correct) {
      setIsCorrect(true);
      eduSound.playCorrect();
      const points = 10 + streak * 2;
      setScore((s) => s + points);
      setStars((st) => st + 1);
      setStreak((str) => str + 1);

      setTimeout(() => {
        if (currentIndex + 1 < quizPool.length) {
          setCurrentIndex((i) => i + 1);
          setSelectedOpt(null);
          setIsCorrect(null);
          setShowHint(false);
        } else {
          eduSound.playVictory();
          setIsGameOver(true);
          onFinishGame(score + points, stars + 1);
        }
      }, 1200);
    } else {
      setIsCorrect(false);
      eduSound.playWrong();
      setStreak(0);
      const nextLives = lives - 1;
      setLives(nextLives);
      setShowHint(true);

      setTimeout(() => {
        if (nextLives <= 0) {
          setIsGameOver(true);
          onFinishGame(score, stars);
        } else {
          setSelectedOpt(null);
          setIsCorrect(null);
        }
      }, 1400);
    }
  };

  if (isGameOver) {
    const isWin = lives > 0;
    const grade = score > 60 ? '5 (Отлично!)' : score > 35 ? '4 (Хорошо!)' : '3 (Тренируйся ещё!)';

    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-50 flex items-center justify-center border border-blue-200">
          <Trophy className="w-10 h-10 text-blue-600" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            {isWin ? 'Викторина пройдена! 🦉' : 'Попробуем ещё раз!'}
          </h2>
          <p className="text-slate-600 text-xs">
            {isWin
              ? `Отличные знания программы ${gradeLevel} класса!`
              : 'Ошибки помогают нам учиться! Давай повторим правило.'}
          </p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 flex items-center justify-around text-xs">
          <div>
            <span className="text-slate-400 font-bold block uppercase text-[10px]">Оценка</span>
            <span className="text-lg font-black font-fun text-slate-800">{grade}</span>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <span className="text-slate-400 font-bold block uppercase text-[10px]">Очки</span>
            <span className="text-lg font-black font-fun text-slate-800">{score}</span>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <span className="text-slate-400 font-bold block uppercase text-[10px]">Звёзды</span>
            <span className="text-lg font-black font-fun text-amber-500">⭐ {stars}</span>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={() => {
              setCurrentIndex(0);
              setLives(3);
              setScore(0);
              setStars(0);
              setStreak(0);
              setIsGameOver(false);
              setSelectedOpt(null);
              setIsCorrect(null);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Заново</span>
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
      {/* HUD Header */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={onBackToMenu}
          className="font-bold text-slate-500 hover:text-slate-800 transition-colors py-1 px-2.5 rounded-lg hover:bg-slate-100"
        >
          ← Назад
        </button>

        {/* Lives Counter */}
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((heart) => (
            <Heart
              key={heart}
              className={`w-5 h-5 transition-all ${
                heart <= lives
                  ? 'fill-rose-500 text-rose-500'
                  : 'fill-slate-200 text-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{stars}</span>
          </div>
          <span className="font-bold text-slate-500">
            {currentIndex + 1} / {quizPool.length}
          </span>
        </div>
      </div>

      {/* Quiz Card Stage */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 text-center space-y-5">
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            {gradeLevel} класс · Викторина
          </span>
          <span className="text-xs font-semibold text-slate-600">
            Выбери правильную букву или сочетание
          </span>
        </div>

        {/* Question Word */}
        <div className="py-2">
          <div className="inline-block bg-slate-50 px-6 py-4 rounded-2xl border border-slate-200">
            <span className="text-3xl sm:text-4xl font-black font-fun text-slate-800 tracking-wide">
              {currentItem.wordWithGap.replace('_', ' ? ')}
            </span>
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
          {currentItem.options.map((opt) => {
            const isSelected = selectedOpt === opt;
            let style =
              'bg-slate-50 hover:bg-amber-50 text-slate-800 border-2 border-slate-200 hover:border-amber-400';

            if (isSelected) {
              if (isCorrect === true) {
                style = 'bg-emerald-500 text-white border-2 border-emerald-400 scale-105';
              } else if (isCorrect === false) {
                style = 'bg-rose-500 text-white border-2 border-rose-400';
              }
            }

            return (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                disabled={selectedOpt !== null}
                className={`py-3.5 px-4 rounded-xl font-fun font-black text-2xl uppercase transition-all transform active:scale-95 shadow-sm ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {showHint && currentItem.hint && (
          <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-xs font-semibold flex items-center justify-center gap-2 animate-in fade-in">
            <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Подсказка: {currentItem.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
};
