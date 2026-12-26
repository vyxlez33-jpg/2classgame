import React, { useState } from 'react';
import {
  Rocket,
  Star,
  Sparkles,
  Trophy,
  RotateCcw,
  HelpCircle,
  Zap,
} from 'lucide-react';
import { WordExercise, TopicId, GradeLevel } from '../../types/game';
import { WORD_EXERCISES, TOPICS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SpaceRocketGameProps {
  selectedTopic: TopicId;
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SpaceRocketGame: React.FC<SpaceRocketGameProps> = ({
  selectedTopic,
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const filteredWords = React.useMemo(() => {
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
  const [starsWon, setStarsWon] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [rocketBoost, setRocketBoost] = useState(false);

  const currentWord = filteredWords[currentIndex] || filteredWords[0];
  const topicMeta = TOPICS.find((t) => t.id === selectedTopic) || TOPICS[0];

  const handleChooseLetter = (letter: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(letter);
    const correct = letter.toLowerCase() === currentWord.correctLetter.toLowerCase();

    if (correct) {
      setIsAnswerCorrect(true);
      eduSound.playCorrect();
      setRocketBoost(true);

      const pointsEarned = 10 + streak * 2;
      setScore((prev) => prev + pointsEarned);
      setStreak((prev) => prev + 1);
      setStarsWon((prev) => prev + 1);

      setTimeout(() => {
        setRocketBoost(false);
        if (currentIndex + 1 < filteredWords.length) {
          setCurrentIndex((prev) => prev + 1);
          setSelectedAnswer(null);
          setIsAnswerCorrect(null);
          setShowHint(false);
        } else {
          eduSound.playVictory();
          setIsGameOver(true);
          onFinishGame(score + pointsEarned, starsWon + 1);
        }
      }, 1200);
    } else {
      setIsAnswerCorrect(false);
      eduSound.playWrong();
      setStreak(0);
      setShowHint(true);

      setTimeout(() => {
        setSelectedAnswer(null);
        setIsAnswerCorrect(null);
      }, 1400);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center border border-amber-300">
          <Trophy className="w-10 h-10 text-amber-600" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Полёт завершён! 🚀
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Отличный результат для {gradeLevel} класса!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200">
            <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider">
              Баллы
            </span>
            <span className="text-2xl font-black font-fun text-slate-800 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-3 border border-amber-200">
            <span className="text-[11px] text-amber-700 font-bold block uppercase tracking-wider">
              Звёзды
            </span>
            <div className="flex items-center justify-center gap-1 text-2xl font-black font-fun text-amber-600 tabular-nums">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>{starsWon}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            onClick={() => {
              setCurrentIndex(0);
              setScore(0);
              setStarsWon(0);
              setStreak(0);
              setSelectedAnswer(null);
              setIsAnswerCorrect(null);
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

  const progressPercent = ((currentIndex + 1) / filteredWords.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={onBackToMenu}
          className="font-bold text-slate-500 hover:text-slate-800 transition-colors py-1 px-2.5 rounded-lg hover:bg-slate-100"
        >
          ← Назад
        </button>

        <div className="flex-1 max-w-xs space-y-1">
          <div className="flex justify-between font-bold text-slate-600 text-[11px]">
            <span>Вопрос {currentIndex + 1} из {filteredWords.length}</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{starsWon}</span>
          </div>
          <span className="font-bold text-slate-500 font-mono hidden sm:inline">
            {score} очков
          </span>
        </div>
      </div>

      {/* Main Game Stage */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-indigo-200 min-h-[360px] flex flex-col justify-between p-6">
        <img
          src="/src/assets/images/russian_rocket_space_1798286426646.jpg"
          alt="Космический полёт"
          className="absolute inset-0 w-full h-full object-cover brightness-90 filter"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-slate-950/60" />

        {/* Top Floating Badge */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold">
            {gradeLevel} класс · {topicMeta.shortTitle}
          </span>

          {streak > 1 && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
              Серия: {streak}x
            </span>
          )}
        </div>

        {/* Question Word */}
        <div className="relative z-10 text-center py-6 space-y-2">
          <span className="text-xs font-bold text-sky-200 uppercase tracking-widest block">
            Какая буква пропущена?
          </span>

          <div className="inline-block bg-white/95 backdrop-blur-md px-6 py-4 rounded-3xl shadow-xl border-3 border-amber-300">
            <div className="text-3xl sm:text-5xl font-black font-fun tracking-wider text-slate-800">
              {currentWord.wordWithGap.split('_').map((part, i, arr) => (
                <React.Fragment key={i}>
                  <span>{part}</span>
                  {i < arr.length - 1 && (
                    <span className="inline-block mx-1 w-10 sm:w-14 border-b-4 border-amber-500 text-amber-500 font-extrabold text-center animate-pulse">
                      {selectedAnswer || '?'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {currentWord.checkWord && showHint && (
            <div className="inline-block px-3 py-1 rounded-xl bg-emerald-600/90 text-white text-xs font-bold backdrop-blur-sm shadow-md animate-in fade-in">
              Проверочное слово: <u>{currentWord.checkWord}</u>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="relative z-10 max-w-sm mx-auto w-full space-y-2">
          <div className="grid grid-cols-2 gap-3">
            {currentWord.options.map((letter) => {
              const isSelected = selectedAnswer === letter;
              let btnStyle =
                'bg-white hover:bg-amber-50 text-slate-800 border-2 border-slate-200 hover:border-amber-400 shadow-md';

              if (isSelected) {
                if (isAnswerCorrect === true) {
                  btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-300 scale-105';
                } else if (isAnswerCorrect === false) {
                  btnStyle = 'bg-rose-500 text-white border-2 border-rose-300';
                }
              }

              return (
                <button
                  key={letter}
                  onClick={() => handleChooseLetter(letter)}
                  disabled={selectedAnswer !== null}
                  className={`py-3.5 px-4 rounded-2xl font-fun font-black text-2xl uppercase transition-all transform active:scale-95 flex items-center justify-center gap-2 ${btnStyle}`}
                >
                  <Rocket
                    className={`w-5 h-5 ${
                      rocketBoost && isSelected ? 'text-amber-300 animate-bounce' : 'text-slate-400'
                    }`}
                  />
                  <span>{letter}</span>
                </button>
              );
            })}
          </div>

          {currentWord.hint && (
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 bg-slate-900/80 px-3 py-1 rounded-full border border-amber-300/30">
                <HelpCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{currentWord.hint}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
