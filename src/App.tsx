import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Star,
  Trophy,
  BookOpen,
  Award,
  Volume2,
  VolumeX,
  Rocket,
  Package,
  Search,
  Train,
  CheckCircle2,
  Play,
  Zap,
  Flame,
  Footprints,
  Compass,
} from 'lucide-react';
import { TopicId, GameModeId, PlayerProfile, GradeLevel } from './types/game';
import { TOPICS } from './data/russianCurriculum';
import { SpaceRocketGame } from './components/games/SpaceRocketGame';
import { TreasureChestsGame } from './components/games/TreasureChestsGame';
import { SmartOwlQuiz } from './components/games/SmartOwlQuiz';
import { DetectiveGame } from './components/games/DetectiveGame';
import { SyllableTrainGame } from './components/games/SyllableTrainGame';
import { BalloonPopGame } from './components/games/BalloonPopGame';
import { ForestBridgeGame } from './components/games/ForestBridgeGame';
import { RulesGuideModal } from './components/RulesGuideModal';
import { CertificateModal } from './components/CertificateModal';
import { eduSound } from './utils/eduAudio';

const DEFAULT_PROFILE: PlayerProfile = {
  name: 'Ученик',
  stars: 18,
  score: 240,
  level: 2,
  correctAnswersCount: 22,
  gamesPlayed: 6,
  streak: 3,
  completedTopics: { shypyashie: true },
};

export default function App() {
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>(2);
  const [selectedTopic, setSelectedTopic] = useState<TopicId>('shypyashie');
  const [activeGame, setActiveGame] = useState<GameModeId | null>(null);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleGradeChange = (newGrade: GradeLevel) => {
    setCurrentGrade(newGrade);
    const topicsForGrade = TOPICS.filter(
      (t) => t.id !== 'all' && (t.gradeLevel === newGrade || t.gradeLevel === 'all')
    );
    if (!topicsForGrade.some((t) => t.id === selectedTopic)) {
      setSelectedTopic(topicsForGrade[0]?.id || 'shypyashie');
    }
    eduSound.playCorrect();
  };

  const [profile, setProfile] = useState<PlayerProfile>(() => {
    try {
      const saved = localStorage.getItem('gramoteika_profile_2class_v2');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  useEffect(() => {
    localStorage.setItem('gramoteika_profile_2class_v2', JSON.stringify(profile));
  }, [profile]);

  const toggleSound = () => {
    const next = eduSound.toggleMute();
    setIsMuted(next);
  };

  const handleFinishGame = (scoreEarned: number, starsEarned: number) => {
    setProfile((prev) => {
      const nextStars = prev.stars + starsEarned;
      const nextScore = prev.score + scoreEarned;
      const nextLevel = Math.floor(nextScore / 150) + 1;

      return {
        ...prev,
        score: nextScore,
        stars: nextStars,
        level: nextLevel,
        gamesPlayed: prev.gamesPlayed + 1,
        correctAnswersCount: prev.correctAnswersCount + (starsEarned > 0 ? 5 : 2),
        completedTopics: {
          ...prev.completedTopics,
          [selectedTopic]: true,
        },
      };
    });
  };

  const handleUpdateName = (newName: string) => {
    setProfile((prev) => ({ ...prev, name: newName }));
  };

  const visibleTopics = TOPICS.filter(
    (topic) => topic.gradeLevel === currentGrade || topic.gradeLevel === 'all'
  );

  return (
    <div className="min-h-screen bg-[#f3f4f8] text-slate-800 flex flex-col font-sans selection:bg-amber-300">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo & Brand */}
          <div
            onClick={() => setActiveGame(null)}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-400 p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <span className="text-2xl">🦊</span>
            </div>
            <div>
              <span className="font-fun font-black text-lg sm:text-xl tracking-tight text-slate-900 block leading-none">
                ГРАМОТЕЙКА
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-amber-600 uppercase tracking-wider block">
                Русский язык · {currentGrade} класс
              </span>
            </div>
          </div>

          {/* Grade Switcher (2, 3, 4 класс) */}
          <div className="flex items-center p-1 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner">
            {([2, 3, 4] as GradeLevel[]).map((grade) => (
              <button
                key={grade}
                onClick={() => handleGradeChange(grade)}
                className={`px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-xl font-fun text-xs sm:text-sm font-bold transition-all ${
                  currentGrade === grade
                    ? 'bg-amber-400 text-slate-900 shadow-sm font-black scale-100'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {grade} класс
              </button>
            ))}
          </div>

          {/* Player Progress Stats & Quick Access */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Stars Count */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 font-fun font-black text-xs sm:text-sm shadow-inner">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500 animate-spin" />
              <span>{profile.stars}</span>
              <span className="hidden sm:inline font-bold text-[10px] text-amber-700 uppercase">
                звёзд
              </span>
            </div>

            {/* Streak Counter */}
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 font-fun font-bold text-xs">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-600" />
              <span>{profile.streak} дня</span>
            </div>

            {/* Rules Button */}
            <button
              onClick={() => setIsRulesModalOpen(true)}
              className="py-1.5 px-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Правила</span>
            </button>

            {/* Diploma Button */}
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="py-1.5 px-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <Award className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Грамота</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              title={isMuted ? 'Включить звук' : 'Выключить звук'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-amber-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7">
        {activeGame === 'rocket' ? (
          <SpaceRocketGame
            selectedTopic={selectedTopic}
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'chests' ? (
          <TreasureChestsGame
            selectedTopic={selectedTopic}
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'quiz' ? (
          <SmartOwlQuiz
            selectedTopic={selectedTopic}
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'detective' ? (
          <DetectiveGame
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'train' ? (
          <SyllableTrainGame
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'balloons' ? (
          <BalloonPopGame
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : activeGame === 'bridge' ? (
          <ForestBridgeGame
            gradeLevel={currentGrade}
            onFinishGame={handleFinishGame}
            onBackToMenu={() => setActiveGame(null)}
          />
        ) : (
          /* Main Hub */
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Mascot Hero Card */}
            <div className="bg-gradient-to-r from-amber-400 via-orange-300 to-amber-300 rounded-3xl p-6 sm:p-8 shadow-xl text-slate-900 border-4 border-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-2 max-w-xl z-10 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 text-slate-900 text-xs font-black uppercase tracking-wider backdrop-blur-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-800" />
                  <span>Школьная программа · {currentGrade} класс · ФГОС</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-fun font-black tracking-tight text-slate-900">
                  Тренажёр по русскому языку
                </h1>
                <p className="text-sm sm:text-base text-slate-800 font-semibold leading-relaxed">
                  Закрепляй правила и орфограммы {currentGrade} класса в 7 развивающих интерактивных играх. Выбирай нужное правило и тренируй безошибочное письмо!
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5 justify-center md:justify-start">
                  <button
                    onClick={() => setIsRulesModalOpen(true)}
                    className="py-2.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-fun font-black text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 active:scale-95"
                  >
                    <BookOpen className="w-4 h-4 text-amber-400" />
                    <span>Справочник правил ({currentGrade} класс)</span>
                  </button>
                  <button
                    onClick={() => setIsCertModalOpen(true)}
                    className="py-2.5 px-4 rounded-2xl bg-white hover:bg-amber-50 text-slate-800 font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-purple-600" />
                    <span>Грамота отличника</span>
                  </button>
                </div>
              </div>

              {/* Mascot Art */}
              <div className="shrink-0 relative z-10">
                <img
                  src="/src/assets/images/russian_mascot_fox_1798286424818.jpg"
                  alt="Умный Лисёнок"
                  className="w-32 h-32 sm:w-44 sm:h-44 rounded-3xl border-4 border-white shadow-2xl object-cover animate-float"
                />
              </div>
            </div>

            {/* Step 1: Pick Topic for Current Grade */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-fun font-black text-xl text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-900 text-xs flex items-center justify-center font-black">
                      1
                    </span>
                    <span>Выбери тему ({currentGrade} класс):</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Орфограммы и тренировочные базы подготовлены для программы {currentGrade} класса
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {visibleTopics.map((topic) => {
                  const isSelected = selectedTopic === topic.id;
                  const isCompleted = profile.completedTopics[topic.id];

                  return (
                    <button
                      key={topic.id}
                      onClick={() => {
                        setSelectedTopic(topic.id);
                        eduSound.playCorrect();
                      }}
                      className={`p-3.5 rounded-2xl border-3 text-left transition-all transform active:scale-95 group relative ${
                        isSelected
                          ? 'bg-white border-amber-400 shadow-lg ring-4 ring-amber-400/20 scale-[1.02]'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span
                          className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: topic.accentBg,
                            color: topic.color,
                          }}
                        >
                          {topic.badge}
                        </span>
                        {isCompleted && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                      </div>

                      <h4 className="font-fun font-black text-sm text-slate-800 group-hover:text-amber-600 transition-colors line-clamp-1">
                        {topic.shortTitle}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                        {topic.description}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold">
                        <span className="text-slate-400 truncate max-w-[110px]">
                          {topic.examples.slice(0, 2).join(', ')}...
                        </span>
                        <span
                          className={`font-fun ${
                            isSelected ? 'text-amber-600 font-black' : 'text-slate-400'
                          }`}
                        >
                          {isSelected ? 'Выбрано ✓' : 'Выбрать'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pick Game */}
            <div className="space-y-3 pt-2">
              <div>
                <h3 className="font-fun font-black text-xl text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-black">
                    2
                  </span>
                  <span>Выбери развивающую игру ({currentGrade} класс):</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  7 игровых механик для отработки орфограмм без скучных заучиваний
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {/* 1. Space Rocket */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-indigo-200 hover:border-indigo-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner">
                      <img
                        src="/src/assets/images/russian_rocket_space_1798286426646.jpg"
                        alt="Космический полёт"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 left-2 bg-indigo-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🚀 Буквы в космосе
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Космический полёт
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Управляй ракетой и выбирай пропущенные буквы!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('rocket');
                      eduSound.playRocket();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-indigo-500 hover:bg-indigo-600 text-white shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Запустить ракету</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 2. Syllable Train (NEW) */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-teal-200 hover:border-teal-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner bg-teal-50 flex items-center justify-center">
                      <span className="text-5xl animate-bounce">🚂</span>
                      <div className="absolute top-2 left-2 bg-teal-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🚃 Слоги и перенос
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Словесный поезд
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Собирай вагончики по слогам: ма-ши-на, со-ба-ка!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('train');
                      eduSound.playRocket();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Собрать поезд</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 3. Balloon Pop (NEW) */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-rose-200 hover:border-rose-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner bg-rose-50 flex items-center justify-center">
                      <span className="text-5xl animate-float">🎈</span>
                      <div className="absolute top-2 left-2 bg-rose-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🎈 Лопай шарики!
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Орфографический салют
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Лопай шарики с нужными правилами на реакцию!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('balloons');
                      eduSound.playStar();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-rose-500 hover:bg-rose-600 text-white shadow-md shadow-rose-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Лопать шарики</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 4. Forest River Bridge (NEW) */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-emerald-200 hover:border-emerald-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner bg-emerald-50 flex items-center justify-center">
                      <span className="text-5xl animate-pulse">🌉</span>
                      <div className="absolute top-2 left-2 bg-emerald-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🐾 Мостик проверок
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Мостик через речку
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Соедини проверяемые слова с проверочными!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('bridge');
                      eduSound.playStar();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Построить мостик</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 5. Treasure Chests */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-amber-200 hover:border-amber-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner">
                      <img
                        src="/src/assets/images/russian_treasure_chests_1798286424145.jpg"
                        alt="Сундуки сокровищ"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 left-2 bg-amber-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        📦 Сортировка
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Сундуки сокровищ
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Раскладывай слова по волшебным сундукам!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('chests');
                      eduSound.playChest();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Открыть сундуки</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 6. Smart Owl Quiz */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-blue-200 hover:border-blue-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner">
                      <img
                        src="/src/assets/images/russian_detective_owl_1798286427275.jpg"
                        alt="Мудрая Сова"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 left-2 bg-blue-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🦉 Викторина-блиц
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Умный Совёнок
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Блиц-опрос с жизнями и оценками отличника!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('quiz');
                      eduSound.playCorrect();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Начать викторину</span>
                    <span>→</span>
                  </button>
                </div>

                {/* 7. Detective Mistakes */}
                <div className="bg-white rounded-3xl p-4 sm:p-5 border-3 border-purple-200 hover:border-purple-400 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div className="space-y-2.5">
                    <div className="w-full h-28 rounded-2xl overflow-hidden relative shadow-inner bg-purple-50 flex items-center justify-center">
                      <Search className="w-12 h-12 text-purple-400 animate-pulse" />
                      <div className="absolute top-2 left-2 bg-purple-900/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-lg text-[10px] font-bold">
                        🔍 Найди ошибку
                      </div>
                    </div>
                    <div>
                      <h4 className="font-fun font-black text-base text-slate-800">
                        Детектив ошибок
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Отыщи коварные ошибки и исправь волшебной ручкой!
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveGame('detective');
                      eduSound.playStar();
                    }}
                    className="mt-3 w-full py-2 px-3 rounded-xl font-fun font-black text-xs bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20 transition-all flex items-center justify-center gap-1 active:scale-95"
                  >
                    <span>Расследовать дело</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-fun font-black text-amber-600">Грамотейка · {currentGrade} класс</span>
            <span>·</span>
            <span>7 развивающих тренажёров по программе русского языка начальной школы</span>
          </div>
          <div className="flex items-center gap-4 font-bold text-slate-600">
            <button
              onClick={() => setIsRulesModalOpen(true)}
              className="hover:text-amber-600 transition-colors"
            >
              Справочник правил ({currentGrade} класс)
            </button>
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="hover:text-amber-600 transition-colors"
            >
              Именная грамота
            </button>
          </div>
        </div>
      </footer>

      {/* Rules Modal */}
      <RulesGuideModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
        initialTopic={selectedTopic}
        gradeLevel={currentGrade}
      />

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        profile={profile}
        onUpdateName={handleUpdateName}
        gradeLevel={currentGrade}
      />
    </div>
  );
}
