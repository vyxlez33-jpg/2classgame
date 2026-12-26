import React, { useState } from 'react';
import {
  Sparkles,
  Star,
  RotateCcw,
} from 'lucide-react';
import { GradeLevel } from '../../types/game';
import { BALLOON_POP_MISSIONS } from '../../data/russianCurriculum';
import { eduSound } from '../../utils/eduAudio';

interface BalloonPopGameProps {
  gradeLevel: GradeLevel;
  onFinishGame: (score: number, stars: number) => void;
  onBackToMenu: () => void;
}

export const BalloonPopGame: React.FC<BalloonPopGameProps> = ({
  gradeLevel,
  onFinishGame,
  onBackToMenu,
}) => {
  const missions = React.useMemo(() => {
    const matched = BALLOON_POP_MISSIONS.filter((m) => m.gradeLevel === gradeLevel);
    return matched.length > 0 ? matched : BALLOON_POP_MISSIONS;
  }, [gradeLevel]);

  const [missionIndex, setMissionIndex] = useState(0);
  const currentMission = missions[missionIndex] || missions[0];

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
      setFeedback(`Верно! ${balloon.explanation}`);

      const remainingTargets = currentMission.balloons.filter(
        (b) => b.isTarget && !nextPopped.includes(b.id)
      ).length;

      if (remainingTargets === 0) {
        eduSound.playVictory();
        setTimeout(() => {
          if (missionIndex + 1 < missions.length) {
            setMissionIndex((i) => i + 1);
            setPoppedIds([]);
            setFeedback(null);
          } else {
            setIsGameOver(true);
            onFinishGame(score + 10, stars + 1);
          }
        }, 1400);
      }
    } else {
      eduSound.playWrong();
      setFeedback(`Этот шарик лопать не нужно: ${balloon.explanation}`);
      setTimeout(() => setFeedback(null), 1800);
    }
  };

  if (isGameOver) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl text-center border-2 border-slate-200 space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-50 flex items-center justify-center border border-rose-200">
          <Sparkles className="w-10 h-10 text-rose-500" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black font-fun text-slate-800">
            Орфографический салют! 🎈
          </h2>
          <p className="text-slate-600 text-xs font-medium">
            Все нужные слова {gradeLevel} класса найдены!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="bg-rose-50 rounded-2xl p-3 border border-rose-200">
            <span className="text-[11px] text-rose-700 font-bold block uppercase tracking-wider">
              Очки
            </span>
            <span className="text-2xl font-black font-fun text-rose-600 tabular-nums">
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
              setMissionIndex(0);
              setPoppedIds([]);
              setScore(0);
              setStars(0);
              setFeedback(null);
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
          Шарики: {poppedTargetCount} / {targetCount} · {gradeLevel} класс
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold border border-amber-200">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>{stars}</span>
        </div>
      </div>

      {/* Main Balloon Arena */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 text-center space-y-5 min-h-[380px]">
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 font-fun font-bold text-sm">
            {currentMission.prompt}
          </div>
        </div>

        {feedback && (
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 inline-block max-w-sm mx-auto animate-in fade-in">
            {feedback}
          </div>
        )}

        {/* Balloons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3 max-w-md mx-auto">
          {currentMission.balloons.map((b) => {
            const isPopped = poppedIds.includes(b.id);

            if (isPopped) {
              return (
                <div
                  key={b.id}
                  className="h-28 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 font-bold text-xs"
                >
                  <span>Лопнут ✓</span>
                </div>
              );
            }

            return (
              <button
                key={b.id}
                onClick={() => handlePopBalloon(b)}
                className="h-28 rounded-full text-white font-fun font-bold text-sm shadow-md hover:shadow-lg flex flex-col items-center justify-center transition-all transform hover:scale-105 active:scale-95 group relative select-none"
                style={{ backgroundColor: b.color }}
              >
                <span className="px-2 truncate">{b.word}</span>
                <div className="absolute -bottom-1.5 w-2 h-1.5 bg-current rounded-xs" />
                <div className="absolute -bottom-5 w-0.5 h-3.5 bg-slate-300" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
