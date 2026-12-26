import React, { useState } from 'react';
import {
  Sparkles,
  Star,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import { BALLOON_POP_MISSIONS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface BalloonPopGameProps {
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const BalloonPopGame: React.FC<BalloonPopGameProps> = ({
  onFinishGame,
  onBackToMenu,
}) => {
  const [missionIndex, setMissionIndex] = useState(0);
  const currentMission = BALLOON_POP_MISSIONS[missionIndex] || BALLOON_POP_MISSIONS[0];

  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [stars, setStars] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);

  const targetCount = currentMission.balloons.filter((b) => b.isTarget).length;
  const poppedTargetCount = currentMission.balloons.filter(
    (b) => b.isTarget && poppedIds.includes(b.id)
  ).length;

  const handlePopBalloon = (balloon: typeof currentMission.balloons[0]) => {
    if (poppedIds.includes(balloon.id)) return;

    if (balloon.isTarget) {
      eduSound.playStar();
      const nextPopped = [...poppedIds, balloon.id];
      setPoppedIds(nextPopped);
      setStars((s) => s + 1);
      setScore((sc) => sc + 10);
      setFeedback(`Отлично! ${balloon.explanation}`);

      // Check if all targets are popped
      const remainingTargets = currentMission.balloons.filter(
        (b) => b.isTarget && !nextPopped.includes(b.id)
      ).length;

      if (remainingTargets === 0) {
        eduSound.playVictory();
        setTimeout(() => {
          if (missionIndex + 1 < BALLOON_POP_MISSIONS.length) {
            setMissionIndex((i) => i + 1);
            setPoppedIds([]);
            setFeedback(null);
          } else {
            setIsGameOver(true);
            onFinishGame(score + 10, stars + 1);
          }
        }, 1500);
      }
    } else {
      eduSound.playWrong();
      setFeedback(`Ой! ${balloon.explanation}. Этот шарик лопать не нужно!`);
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-4 border-rose-300 space-y-6 animate-in zoom-in-95">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-rose-100 flex items-center justify-center border-4 border-rose-400 animate-bounce">
          <Sparkles className="w-14 h-14 text-rose-500" />
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-fun text-slate-800">
            Орфографический салют! 🎈
          </h2>
          <p className="text-slate-600 font-medium">
            Ты безошибочно лопнул все нужные шарики!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200">
            <span className="text-xs text-rose-700 font-bold block uppercase tracking-wider">
              Набрано очков
            </span>
            <span className="text-3xl font-black font-fun text-rose-600 tabular-nums">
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
              setMissionIndex(0);
              setPoppedIds([]);
              setScore(0);
              setStars(0);
              setFeedback(null);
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
          <span className="text-xs text-rose-500 font-bold block uppercase tracking-wider">
            Раунд {missionIndex + 1} из {BALLOON_POP_MISSIONS.length}
          </span>
          <span className="font-fun font-bold text-slate-800 text-sm">
            Шарики: {poppedTargetCount} / {targetCount}
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 text-amber-600 font-black font-fun text-sm border border-amber-200">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Balloon Arena */}
      <div className="bg-gradient-to-b from-sky-100 via-rose-50/40 to-amber-50/60 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-rose-200 text-center space-y-6 min-h-[400px]">
        {/* Mission Prompt Box */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500 text-white font-fun font-black text-sm sm:text-base shadow-md">
            <span>🎯 {currentMission.prompt}</span>
          </div>
        </div>

        {/* Feedback message banner */}
        {feedback && (
          <div className="p-3 bg-white border-2 border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 shadow-md inline-block max-w-md mx-auto animate-in fade-in">
            {feedback}
          </div>
        )}

        {/* Floating Balloons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 py-4 max-w-xl mx-auto">
          {currentMission.balloons.map((b, i) => {
            const isPopped = poppedIds.includes(b.id);

            if (isPopped) {
              return (
                <div
                  key={b.id}
                  className="h-28 sm:h-36 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-300 font-fun font-bold text-xs"
                >
                  <span>Лопнут ✓</span>
                </div>
              );
            }

            return (
              <button
                key={b.id}
                onClick={() => handlePopBalloon(b)}
                className="h-28 sm:h-36 rounded-full text-white font-fun font-black text-base sm:text-lg shadow-lg hover:shadow-2xl flex flex-col items-center justify-center transition-all transform hover:scale-110 active:scale-95 group relative animate-float select-none"
                style={{
                  backgroundColor: b.color,
                  animationDelay: `${i * 0.4}s`,
                }}
              >
                <span className="drop-shadow-md px-2 truncate">{b.word}</span>

                {/* Balloon Knot and String */}
                <div className="absolute -bottom-2 w-2 h-2 bg-current rounded-xs" />
                <div className="absolute -bottom-6 w-0.5 h-4 bg-slate-400" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
