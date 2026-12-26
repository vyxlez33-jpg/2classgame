import React, { useState, useEffect } from 'react';
import {
  Rocket,
  Star,
  Sparkles,
  Trophy,
  ArrowRight,
  RotateCcw,
  Volume2,
  HelpCircle,
  Zap,
} from 'lucide-react';
import { WordExercise, TopicId } from '../../types/game';
import { WORD_EXERCISES, TOPICS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface SpaceRocketGameProps {
  selectedTopic: TopicId;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const SpaceRocketGame: React.FC<SpaceRocketGameProps> = ({
  selectedTopic,
  onFinishGame,
  onBackToMenu,
}) => {
  // Filter exercises by topic or all
  const filteredWords = React.useMemo(() => {
    let pool =
      selectedTopic === 'all'
        ? WORD_EXERCISES
        : WORD_EXERCISES.filter((w) => w.topicId === selectedTopic);
    // Shuffle pool
    return [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
  }, [selectedTopic]);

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
    if (selectedAnswer !== null) return; // Prevent double click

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
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-amber-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center border-4 border-amber-400 animate-bounce">
          <Trophy className="w-14 h-14 text-amber-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Полёт завершён успешно! 🚀
          </h2>
          <p className="text-slate-600 font-medium">
            Ты отличный космический штурман русского языка!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200">
            <span className="text-xs text-sky-700 font-bold block uppercase tracking-wider">
              Набрано баллов
            </span>
            <span className="text-3xl font-black font-fun text-sky-600 tabular-nums">
              {score}
            </span>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <span className="text-xs text-amber-700 font-bold block uppercase tracking-wider">
              Собрано звёзд
            </span>
            <div className="flex items-center justify-center gap-1.5 text-3xl font-black font-fun text-amber-500 tabular-nums">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
              <span>{starsWon}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
            className="flex-1 py-3 px-6 rounded-2xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Играть ещё раз</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="flex-1 py-3 px-6 rounded-2xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
          >
            В меню игр
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentIndex + 1) / filteredWords.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top HUD */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center justify-between gap-4">
        <button
          onClick={onBackToMenu}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors py-1.5 px-3 rounded-xl hover:bg-slate-100"
        >
          ← Назад к темам
        </button>

        {/* Progress Bar */}
        <div className="flex-1 max-w-xs space-y-1">
          <div className="flex justify-between text-xs font-bold text-slate-600">
            <span>Вопрос {currentIndex + 1} из {filteredWords.length}</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Score and Stars */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{starsWon}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-xl bg-sky-50 text-sky-700 font-bold text-sm border border-sky-200">
            <Zap className="w-4 h-4 text-sky-500 fill-sky-400" />
            <span>{score} очков</span>
          </div>
        </div>
      </div>

      {/* Main Game Stage (Cosmic Arena) */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-200 min-h-[380px] sm:min-h-[420px] flex flex-col justify-between p-6 sm:p-8">
        {/* Background Image */}
        <img
          src="/src/assets/images/russian_rocket_space_1798286426646.jpg"
          alt="Космический полёт"
          className="absolute inset-0 w-full h-full object-cover brightness-90 filter"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-slate-950/60" />

        {/* Top Floating Badge */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold shadow-md">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>Тема: {topicMeta.shortTitle}</span>
          </div>

          {streak > 1 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black shadow-lg animate-bounce">
              <span>Серия: {streak}x 🔥</span>
            </div>
          )}
        </div>

        {/* Center: The Word in Stars with Blank */}
        <div className="relative z-10 text-center py-6 sm:py-10 space-y-3">
          <span className="text-xs font-bold text-sky-200 uppercase tracking-widest block drop-shadow">
            Какая буква пропущена?
          </span>

          {/* Interactive Word Card */}
          <div className="inline-block bg-white/95 backdrop-blur-md px-8 py-5 rounded-3xl shadow-2xl border-4 border-amber-300 transform transition-transform hover:scale-105">
            <div className="text-4xl sm:text-6xl font-black font-fun tracking-wider text-slate-800">
              {currentWord.wordWithGap.split('_').map((part, i, arr) => (
                <React.Fragment key={i}>
                  <span>{part}</span>
                  {i < arr.length - 1 && (
                    <span className="inline-block mx-1 w-12 sm:w-16 border-b-4 sm:border-b-8 border-amber-500 text-amber-500 font-extrabold text-center animate-pulse">
                      {selectedAnswer || '?'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Verification check word if available */}
          {currentWord.checkWord && showHint && (
            <div className="inline-block px-4 py-1.5 rounded-xl bg-emerald-500/90 text-white text-xs font-bold backdrop-blur-sm shadow-md animate-in fade-in">
              💡 Проверочное слово: <u>{currentWord.checkWord}</u>
            </div>
          )}
        </div>

        {/* Bottom: Rocket Thruster Options (Choice Buttons) */}
        <div className="relative z-10 max-w-md mx-auto w-full space-y-3">
          <div className="grid grid-cols-2 gap-4">
            {currentWord.options.map((letter) => {
              const isSelected = selectedAnswer === letter;
              let btnStyle =
                'bg-white hover:bg-amber-50 text-slate-800 border-4 border-slate-200 hover:border-amber-400 shadow-xl';

              if (isSelected) {
                if (isAnswerCorrect === true) {
                  btnStyle =
                    'bg-emerald-500 text-white border-4 border-emerald-300 shadow-emerald-500/50 scale-105';
                } else if (isAnswerCorrect === false) {
                  btnStyle =
                    'bg-rose-500 text-white border-4 border-rose-300 shadow-rose-500/50 shake';
                }
              }

              return (
                <button
                  key={letter}
                  onClick={() => handleChooseLetter(letter)}
                  disabled={selectedAnswer !== null}
                  className={`py-4 sm:py-5 px-6 rounded-3xl font-fun font-black text-3xl sm:text-4xl uppercase tracking-wider transition-all transform active:scale-95 flex items-center justify-center gap-3 ${btnStyle}`}
                >
                  <Rocket
                    className={`w-7 h-7 sm:w-8 h-8 ${
                      rocketBoost && isSelected ? 'animate-bounce text-amber-300' : 'text-slate-400'
                    }`}
                  />
                  <span>{letter}</span>
                </button>
              );
            })}
          </div>

          {/* Helpful Rule Hint */}
          {currentWord.hint && (
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 bg-slate-900/70 px-3.5 py-1.5 rounded-full border border-amber-300/30 backdrop-blur-sm">
                <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
                <span>{currentWord.hint}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
