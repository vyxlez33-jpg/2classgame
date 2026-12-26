import React, { useState, useEffect } from 'react';
import {
  Heart,
  Star,
  Sparkles,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
} from 'lucide-react';
import { TopicId, WordExercise } from '../../types/game';
import { WORD_EXERCISES, TOPICS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SmartOwlQuizProps {
  selectedTopic: TopicId;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SmartOwlQuiz: React.FC<SmartOwlQuizProps> = ({
  selectedTopic,
  onFinishGame,
  onBackToMenu,
}) => {
  const quizPool = React.useMemo(() => {
    let pool =
      selectedTopic === 'all'
        ? WORD_EXERCISES
        : WORD_EXERCISES.filter((w) => w.topicId === selectedTopic);
    return [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
  }, [selectedTopic]);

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
      const points = 10 + streak * 3;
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
      }, 1500);
    }
  };

  if (isGameOver) {
    const isWin = lives > 0;
    const grade = score > 70 ? '5 (Отлично!)' : score > 40 ? '4 (Хорошо!)' : '3 (Тренируйся ещё!)';

    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-amber-300 space-y-6 animate-in zoom-in-95">
        <img
          src="/src/assets/images/russian_detective_owl_1798286427275.jpg"
          alt="Мудрая Сова"
          className="w-24 h-24 mx-auto rounded-3xl border-4 border-amber-300 object-cover shadow-lg"
        />

        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black font-fun text-slate-800">
            {isWin ? 'Викторина пройдена! 🦉' : 'Попробуем ещё раз!'}
          </h2>
          <p className="text-slate-600 text-sm">
            {isWin
              ? 'Мудрая Сова восхищена твоими знаниями правил!'
              : 'Ничего страшного, ошибки помогают нам учиться!'}
          </p>
        </div>

        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center justify-around">
          <div>
            <span className="text-xs text-amber-800 font-bold block uppercase">Оценка</span>
            <span className="text-2xl font-black font-fun text-amber-600">{grade}</span>
          </div>
          <div className="h-10 w-px bg-amber-200" />
          <div>
            <span className="text-xs text-amber-800 font-bold block uppercase">Очки</span>
            <span className="text-2xl font-black font-fun text-slate-800">{score}</span>
          </div>
          <div className="h-10 w-px bg-amber-200" />
          <div>
            <span className="text-xs text-amber-800 font-bold block uppercase">Звёзды</span>
            <span className="text-2xl font-black font-fun text-amber-500">⭐ {stars}</span>
          </div>
        </div>

        <div className="flex gap-3">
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
            className="flex-1 py-3 px-5 rounded-2xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Пройти заново</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="flex-1 py-3 px-5 rounded-2xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
          >
            В меню
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* HUD Header */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center justify-between gap-4">
        <button
          onClick={onBackToMenu}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors py-1.5 px-3 rounded-xl hover:bg-slate-100"
        >
          ← Назад
        </button>

        {/* Lives Counter */}
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((heart) => (
            <Heart
              key={heart}
              className={`w-6 h-6 transition-all ${
                heart <= lives
                  ? 'fill-rose-500 text-rose-500 animate-pulse'
                  : 'fill-slate-200 text-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Score & Stars */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{stars}</span>
          </div>
          <span className="text-xs font-bold font-fun text-slate-600">
            {currentIndex + 1} / {quizPool.length}
          </span>
        </div>
      </div>

      {/* Quiz Card Stage */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-200 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/src/assets/images/russian_detective_owl_1798286427275.jpg"
            alt="Сова"
            className="w-14 h-14 rounded-2xl border-2 border-amber-300 object-cover shadow"
          />
          <div className="text-left">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block">
              Вопрос от Мудрой Совы
            </span>
            <span className="text-sm font-bold text-slate-700">
              Выбери правильную букву для слова!
            </span>
          </div>
        </div>

        {/* Question Word */}
        <div className="py-4">
          <div className="inline-block bg-slate-50 px-8 py-5 rounded-3xl shadow-inner border-2 border-slate-200">
            <span className="text-4xl sm:text-5xl font-black font-fun text-slate-800 tracking-wide">
              {currentItem.wordWithGap.replace('_', ' ? ')}
            </span>
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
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
                className={`py-4 px-6 rounded-2xl font-fun font-black text-3xl uppercase transition-all transform active:scale-95 shadow-md ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Hint Callout */}
        {showHint && currentItem.hint && (
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-300 text-amber-800 text-xs font-bold flex items-center justify-center gap-2 animate-in fade-in">
            <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Подсказка: {currentItem.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
};
