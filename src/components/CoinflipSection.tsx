import React, { useState, useEffect } from 'react';
import {
  Coins,
  Zap,
  Plus,
  RotateCw,
  Trophy,
  Sparkles,
  ArrowRight,
  X,
  Swords,
} from 'lucide-react';
import { CoinflipGame, CoinSide, PetInstance, RobloxUser, RecentWin } from '../types';
import { soundManager } from '../utils/audio';
import { createProvablyFairGame, determineOutcome } from '../utils/provablyFair';
import { CoinSideIcon } from './CoinSideIcon';
import { PetImage } from './PetImage';

interface CoinflipSectionProps {
  user: RobloxUser | null;
  onOpenLogin: () => void;
  onUpdateUser: (updatedUser: RobloxUser) => void;
  onRecordWin: (win: RecentWin) => void;
  activeDuels: CoinflipGame[];
  setActiveDuels: React.Dispatch<React.SetStateAction<CoinflipGame[]>>;
}

export const CoinflipSection: React.FC<CoinflipSectionProps> = ({
  user,
  onOpenLogin,
  onUpdateUser,
  onRecordWin,
  activeDuels,
  setActiveDuels,
}) => {
  // Bet controls
  const [betAmount, setBetAmount] = useState<number>(250);
  const [selectedSide, setSelectedSide] = useState<CoinSide>('HEADS');
  const [selectedPets, setSelectedPets] = useState<PetInstance[]>([]);
  const [isWageringPets, setIsWageringPets] = useState(false);

  // Active Flip Arena Modal
  const [activeFlipGame, setActiveFlipGame] = useState<CoinflipGame | null>(null);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipResult, setFlipResult] = useState<CoinSide | null>(null);
  const [flipWinner, setFlipWinner] = useState<{ username: string; side: CoinSide } | null>(null);

  // Populate realistic initial duels
  useEffect(() => {
    if (activeDuels.length < 3) {
      const initialRooms: CoinflipGame[] = [
        {
          id: `duel-${Date.now()}-1`,
          creator: {
            username: 'ShadowHunter_RBX',
            avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
            robloxId: '38194012',
          },
          creatorSide: 'HEADS',
          wagerValue: 500,
          status: 'waiting',
          createdAt: Date.now() - 35000,
          provablyFair: {
            serverHash: 'a7c93e41b9e023f03847291a104bce94381029c9103948e91048a8c192039481',
            clientSeed: 'client_seed_8410',
            nonce: 42,
          },
        },
        {
          id: `duel-${Date.now()}-2`,
          creator: {
            username: 'AdoptMe_HighRoller',
            avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
            robloxId: '98410294',
          },
          creatorSide: 'TAILS',
          wagerValue: 1500,
          status: 'waiting',
          createdAt: Date.now() - 15000,
          provablyFair: {
            serverHash: 'e10943810c920193481029c9481023910c019284019284019284019284019284',
            clientSeed: 'client_seed_9104',
            nonce: 43,
          },
        },
        {
          id: `duel-${Date.now()}-3`,
          creator: {
            username: 'FrostyTrader_99',
            avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80',
            robloxId: '49102834',
          },
          creatorSide: 'HEADS',
          wagerValue: 750,
          status: 'waiting',
          createdAt: Date.now() - 8000,
          provablyFair: {
            serverHash: 'f482019284710293847102938471029384710293847102938471029384710293',
            clientSeed: 'client_seed_1029',
            nonce: 44,
          },
        },
      ];
      setActiveDuels(initialRooms);
    }
  }, [activeDuels.length, setActiveDuels]);

  // Total wager calculation
  const totalWager = isWageringPets
    ? selectedPets.reduce((acc, p) => acc + Math.round(p.value * 100), 0)
    : betAmount;

  // Run flip animation and outcome
  const runCoinflip = async (game: CoinflipGame) => {
    setActiveFlipGame(game);
    setIsFlipping(true);
    setFlipResult(null);
    setFlipWinner(null);

    const tickInterval = setInterval(() => {
      soundManager.playTick();
    }, 160);

    const serverSeed = game.provablyFair.serverSeed || 'bankro_provably_fair_random_seed_' + Date.now();
    const outcome = await determineOutcome(
      serverSeed,
      game.provablyFair.clientSeed,
      game.provablyFair.nonce
    );

    setTimeout(() => {
      clearInterval(tickInterval);
      soundManager.playCoinLand();

      setFlipResult(outcome.side);
      setIsFlipping(false);

      const isCreatorWinner = game.creatorSide === outcome.side;
      const winnerData = isCreatorWinner
        ? { username: game.creator.username, side: game.creatorSide }
        : {
            username: game.opponent?.username || 'Bankro Bot',
            side: (game.creatorSide === 'HEADS' ? 'TAILS' : 'HEADS') as CoinSide,
          };

      setFlipWinner(winnerData);

      const winPayout = game.wagerValue * 2;
      onRecordWin({
        id: `win-${Date.now()}`,
        winner: winnerData.username,
        avatarUrl:
          winnerData.username === user?.username
            ? user.avatarUrl
            : isCreatorWinner
            ? game.creator.avatarUrl
            : (game.opponent?.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'),
        wonValue: winPayout,
        betValue: game.wagerValue,
        side: outcome.side,
        itemDescription: game.wagerItems?.length
          ? `${game.wagerItems[0].name} (${game.wagerItems[0].variant})`
          : undefined,
        timestamp: Date.now(),
        provablyFairHash: outcome.hash,
      });

      if (user) {
        const userWon = winnerData.username === user.username;
        if (userWon) {
          soundManager.playWin();
          onUpdateUser({
            ...user,
            balance: user.balance + winPayout,
            stats: {
              ...user.stats,
              coinflipsPlayed: user.stats.coinflipsPlayed + 1,
              totalWon: user.stats.totalWon + winPayout,
              bestWin: Math.max(user.stats.bestWin, winPayout),
              winStreak: user.stats.winStreak + 1,
            },
          });
        } else {
          soundManager.playLoss();
          onUpdateUser({
            ...user,
            stats: {
              ...user.stats,
              coinflipsPlayed: user.stats.coinflipsPlayed + 1,
              totalLost: user.stats.totalLost + game.wagerValue,
              winStreak: 0,
            },
          });
        }
      }

      // Remove finished duel from lobby
      setActiveDuels((prev) => prev.filter((d) => d.id !== game.id));
    }, 3200);
  };

  // Create duel
  const handleCreateOrPlay = async (vsBot = false) => {
    if (!user) {
      onOpenLogin();
      return;
    }

    if (totalWager <= 0) return;

    if (user.balance < totalWager && !isWageringPets) {
      alert('Insufficient Bankro coins balance! Please deposit or select pets to bet.');
      return;
    }

    const nextBalance = isWageringPets ? user.balance : user.balance - totalWager;
    let nextInventory = [...user.inventory];
    if (isWageringPets && selectedPets.length > 0) {
      const selectedIds = new Set(selectedPets.map((p) => p.instanceId));
      nextInventory = nextInventory.filter((p) => !selectedIds.has(p.instanceId));
      setSelectedPets([]);
    }

    onUpdateUser({
      ...user,
      balance: nextBalance,
      inventory: nextInventory,
    });

    const pf = await createProvablyFairGame(user.stats.coinflipsPlayed + 1);

    const newGame: CoinflipGame = {
      id: `duel-${Date.now()}`,
      creator: {
        username: user.username,
        avatarUrl: user.avatarUrl,
        robloxId: user.robloxId,
      },
      creatorSide: selectedSide,
      wagerValue: totalWager,
      wagerItems: isWageringPets ? selectedPets : undefined,
      status: 'waiting',
      createdAt: Date.now(),
      provablyFair: pf,
    };

    if (vsBot) {
      newGame.opponent = {
        username: 'Bankro Bot',
        avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80',
        robloxId: '7777777',
      };
      runCoinflip(newGame);
    } else {
      setActiveDuels((prev) => [newGame, ...prev]);
      soundManager.playClick();

      // Trigger automatic opponent match after 3-4s
      setTimeout(() => {
        newGame.opponent = {
          username: 'AdoptMePro_Trader',
          avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
          robloxId: '5589124',
        };
        runCoinflip(newGame);
      }, 3500);
    }
  };

  const handleJoinDuel = (duel: CoinflipGame) => {
    if (!user) {
      onOpenLogin();
      return;
    }

    if (user.balance < duel.wagerValue) {
      alert(`You need ${duel.wagerValue.toLocaleString()} Coins to join this duel.`);
      return;
    }

    onUpdateUser({
      ...user,
      balance: user.balance - duel.wagerValue,
    });

    const joinedDuel: CoinflipGame = {
      ...duel,
      opponent: {
        username: user.username,
        avatarUrl: user.avatarUrl,
        robloxId: user.robloxId,
      },
    };

    runCoinflip(joinedDuel);
  };

  return (
    <div className="space-y-6">
      {/* Ampflip Style: Compact Bet Control Bar */}
      <div className="bg-[#101118] border border-[#212332] rounded-xl p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
          {/* 1. Pick Side: Heads Icon vs Tails Icon */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider shrink-0">
              Pick Side:
            </span>
            <div className="flex items-center gap-2">
              {/* HEADS Button with Coin Icon */}
              <button
                type="button"
                onClick={() => {
                  setSelectedSide('HEADS');
                  soundManager.playClick();
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                  selectedSide === 'HEADS'
                    ? 'bg-amber-500/20 border-amber-400 shadow-md shadow-amber-500/20 ring-1 ring-amber-400'
                    : 'bg-[#151620] border-[#252737] hover:border-zinc-700 opacity-70 hover:opacity-100'
                }`}
              >
                <CoinSideIcon side="HEADS" size="md" active={selectedSide === 'HEADS'} />
                <span className="font-display font-black text-xs text-amber-400 tracking-wide">
                  HEADS
                </span>
              </button>

              {/* TAILS Button with Coin Icon */}
              <button
                type="button"
                onClick={() => {
                  setSelectedSide('TAILS');
                  soundManager.playClick();
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                  selectedSide === 'TAILS'
                    ? 'bg-orange-500/20 border-orange-400 shadow-md shadow-orange-500/20 ring-1 ring-orange-400'
                    : 'bg-[#151620] border-[#252737] hover:border-zinc-700 opacity-70 hover:opacity-100'
                }`}
              >
                <CoinSideIcon side="TAILS" size="md" active={selectedSide === 'TAILS'} />
                <span className="font-display font-black text-xs text-orange-400 tracking-wide">
                  TAILS
                </span>
              </button>
            </div>
          </div>

          {/* 2. Wager Amount & Multipliers */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {!isWageringPets ? (
              <div className="flex items-center gap-1.5 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-44">
                  <Coins className="w-4 h-4 text-amber-400 absolute left-3 top-2.5" />
                  <input
                    type="number"
                    min="10"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Math.max(10, Number(e.target.value)))}
                    className="w-full bg-[#151622] border border-[#2a2c3e] focus:border-amber-500 rounded-lg py-2 pl-9 pr-3 text-xs font-mono font-bold text-white outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBetAmount((prev) => Math.max(10, Math.floor(prev / 2)));
                    soundManager.playClick();
                  }}
                  className="px-2 py-2 rounded-lg bg-[#181926] border border-[#262838] text-[11px] font-mono font-bold text-zinc-300 hover:text-white"
                >
                  1/2
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBetAmount((prev) => prev * 2);
                    soundManager.playClick();
                  }}
                  className="px-2 py-2 rounded-lg bg-[#181926] border border-[#262838] text-[11px] font-mono font-bold text-zinc-300 hover:text-white"
                >
                  2X
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (user) setBetAmount(user.balance);
                    soundManager.playClick();
                  }}
                  className="px-2.5 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[11px] font-mono font-bold text-amber-400 hover:bg-amber-500/25"
                >
                  MAX
                </button>
              </div>
            ) : (
              <div className="text-xs text-amber-400 font-mono font-bold">
                {selectedPets.length} Pets Selected ({(totalWager / 100).toFixed(2)} AMVGG)
              </div>
            )}

            {/* Currency vs Pet Toggle */}
            <div className="flex items-center p-0.5 bg-[#171824] rounded-lg border border-[#27293a] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setIsWageringPets(false)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  !isWageringPets ? 'bg-amber-400 text-black font-bold' : 'text-zinc-400'
                }`}
              >
                Coins
              </button>
              <button
                type="button"
                onClick={() => setIsWageringPets(true)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  isWageringPets ? 'bg-amber-400 text-black font-bold' : 'text-zinc-400'
                }`}
              >
                Pets
              </button>
            </div>
          </div>

          {/* 3. Action Buttons */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            <button
              onClick={() => handleCreateOrPlay(true)}
              disabled={isFlipping || totalWager <= 0}
              className="flex-1 lg:flex-none px-4 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-black shadow-lg shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Flip vs Bot</span>
            </button>

            <button
              onClick={() => handleCreateOrPlay(false)}
              disabled={isFlipping || totalWager <= 0}
              className="flex-1 lg:flex-none px-4 py-2.5 rounded-xl font-bold text-xs bg-[#171824] hover:bg-[#202232] border border-[#282a3c] text-zinc-200 transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Create Duel</span>
            </button>
          </div>
        </div>

        {/* Pet selection drawer if wagering pets */}
        {isWageringPets && user && user.inventory.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[#20212e]">
            <span className="text-[11px] font-bold text-zinc-400 block mb-2">
              Select Adopt Me Pets to Wager:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-36 overflow-y-auto">
              {user.inventory.map((pet) => {
                const isSelected = selectedPets.some((p) => p.instanceId === pet.instanceId);
                return (
                  <button
                    key={pet.instanceId}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedPets(selectedPets.filter((p) => p.instanceId !== pet.instanceId));
                      } else {
                        setSelectedPets([...selectedPets, pet]);
                      }
                      soundManager.playClick();
                    }}
                    className={`p-1.5 rounded-lg border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-[#151620] border-[#222332] text-zinc-400'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-white truncate block">
                      {pet.name}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400">
                      {pet.value.toFixed(1)} AMVGG
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active Coinflip Lobby Grid (Ampflip Style Cards) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
          <div className="flex items-center gap-2">
            <Swords className="w-4 h-4 text-amber-400" />
            <span className="text-white font-display text-sm">ACTIVE COINFLIPS</span>
            <span className="font-mono text-zinc-500">({activeDuels.length})</span>
          </div>
          <span>Total Pot = 2.0x Payout</span>
        </div>

        {activeDuels.length === 0 ? (
          <div className="text-center py-12 bg-[#101118] border border-[#1f202e] rounded-xl text-zinc-500 text-xs">
            No active coinflip duels. Create a duel above to start!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeDuels.map((duel) => {
              const isOpponentSide = duel.creatorSide === 'HEADS' ? 'TAILS' : 'HEADS';
              const isUserCreator = user?.username === duel.creator.username;

              return (
                <div
                  key={duel.id}
                  className="bg-[#11121a] border border-[#222434] hover:border-amber-500/40 rounded-xl p-3.5 shadow-md flex items-center justify-between gap-3 transition-all"
                >
                  {/* Creator Face */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={duel.creator.avatarUrl}
                        alt={duel.creator.username}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg border border-zinc-700 object-cover"
                      />
                      <div className="absolute -bottom-1 -right-1">
                        <CoinSideIcon side={duel.creatorSide} size="xs" />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-white truncate block">
                        {duel.creator.username}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {duel.creatorSide}
                      </span>
                    </div>
                  </div>

                  {/* VS Badge & Pot */}
                  <div className="text-center shrink-0 px-2">
                    <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded uppercase">
                      VS
                    </span>
                    <div className="mt-1 font-mono font-black text-xs text-white tabular-nums">
                      {duel.wagerValue.toLocaleString()} Coins
                    </div>
                    <div className="text-[9px] font-mono text-zinc-500">
                      ≈ {(duel.wagerValue / 100).toFixed(1)} AMVGG
                    </div>
                  </div>

                  {/* Opponent or Join CTA */}
                  <div className="flex items-center gap-2 shrink-0">
                    {isUserCreator ? (
                      <span className="text-xs text-zinc-500 italic px-3 py-1.5">Your Duel</span>
                    ) : (
                      <button
                        onClick={() => handleJoinDuel(duel)}
                        disabled={isFlipping}
                        className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-black font-extrabold text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-1.5"
                      >
                        <CoinSideIcon side={isOpponentSide} size="xs" />
                        <span>Join</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Flip Match Modal (Dramatic Ampflip Arena View) */}
      {activeFlipGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#111219] border border-[#27293d] rounded-2xl p-6 shadow-2xl relative text-zinc-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#212333]">
              <div className="flex items-center gap-2">
                <CoinSideIcon side="HEADS" size="xs" />
                <span className="font-display font-black text-sm tracking-wide text-white uppercase">
                  BANKRO COINFLIP DUEL
                </span>
                <CoinSideIcon side="TAILS" size="xs" />
              </div>
              {!isFlipping && (
                <button
                  onClick={() => setActiveFlipGame(null)}
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Duel Face-Off Area */}
            <div className="py-6 flex items-center justify-between gap-4">
              {/* Player 1 */}
              <div className="text-center flex-1 space-y-2">
                <div className="relative inline-block">
                  <img
                    src={activeFlipGame.creator.avatarUrl}
                    alt={activeFlipGame.creator.username}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl border-2 border-amber-400 object-cover shadow-lg mx-auto"
                  />
                  <div className="absolute -bottom-2 -right-2">
                    <CoinSideIcon side={activeFlipGame.creatorSide} size="sm" />
                  </div>
                </div>
                <div className="font-bold text-xs text-white truncate max-w-[120px] mx-auto">
                  {activeFlipGame.creator.username}
                </div>
                <span className="text-[10px] font-mono text-amber-400 font-extrabold uppercase block">
                  {activeFlipGame.creatorSide}
                </span>
              </div>

              {/* 3D Spinning Coin in Middle */}
              <div className="flex flex-col items-center justify-center px-2">
                <div className="perspective-1000 my-2">
                  <div
                    className={`w-28 h-28 relative transform-style-preserve-3d transition-transform ${
                      isFlipping
                        ? flipResult === 'TAILS'
                          ? 'animate-coin-tails'
                          : 'animate-coin-heads'
                        : ''
                    }`}
                    style={{
                      transform: !isFlipping && flipResult
                        ? flipResult === 'TAILS'
                          ? 'rotateY(180deg)'
                          : 'rotateY(0deg)'
                        : activeFlipGame.creatorSide === 'TAILS'
                        ? 'rotateY(180deg)'
                        : 'rotateY(0deg)',
                    }}
                  >
                    {/* Front Face: HEADS */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border-4 border-amber-200 shadow-2xl flex flex-col items-center justify-center text-black backface-hidden shadow-amber-500/50">
                      <CoinSideIcon side="HEADS" size="xl" />
                    </div>

                    {/* Back Face: TAILS */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-300 via-orange-500 to-amber-700 border-4 border-orange-200 shadow-2xl flex flex-col items-center justify-center text-black backface-hidden rotate-y-180 shadow-orange-500/50">
                      <CoinSideIcon side="TAILS" size="xl" />
                    </div>
                  </div>
                </div>

                <div className="font-mono text-xs font-bold text-zinc-400 mt-2 tabular-nums">
                  Pot: {(activeFlipGame.wagerValue * 2).toLocaleString()} Coins
                </div>
              </div>

              {/* Player 2 */}
              <div className="text-center flex-1 space-y-2">
                <div className="relative inline-block">
                  <img
                    src={
                      activeFlipGame.opponent?.avatarUrl ||
                      'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80'
                    }
                    alt="Opponent"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl border-2 border-orange-400 object-cover shadow-lg mx-auto"
                  />
                  <div className="absolute -bottom-2 -right-2">
                    <CoinSideIcon
                      side={activeFlipGame.creatorSide === 'HEADS' ? 'TAILS' : 'HEADS'}
                      size="sm"
                    />
                  </div>
                </div>
                <div className="font-bold text-xs text-white truncate max-w-[120px] mx-auto">
                  {activeFlipGame.opponent?.username || 'Opponent'}
                </div>
                <span className="text-[10px] font-mono text-orange-400 font-extrabold uppercase block">
                  {activeFlipGame.creatorSide === 'HEADS' ? 'TAILS' : 'HEADS'}
                </span>
              </div>
            </div>

            {/* Flip Result Announcement */}
            <div className="text-center pt-3 border-t border-[#212333]">
              {isFlipping ? (
                <div className="flex items-center justify-center gap-2 text-amber-400 font-display font-black text-sm animate-pulse">
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>FLIPPING COIN...</span>
                </div>
              ) : flipWinner ? (
                <div className="space-y-2 animate-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-center gap-2 text-lg font-display font-black text-amber-400">
                    <Trophy className="w-5 h-5 text-amber-300 animate-bounce" />
                    <span>{flipWinner.username} WON!</span>
                    <CoinSideIcon side={flipWinner.side} size="xs" />
                  </div>
                  <button
                    onClick={() => setActiveFlipGame(null)}
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs shadow-md transition-all"
                  >
                    Close Duel
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
