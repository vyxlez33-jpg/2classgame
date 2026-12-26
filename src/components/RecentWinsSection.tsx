import React, { useState } from 'react';
import {
  Trophy,
  ShieldCheck,
  Flame,
} from 'lucide-react';
import { RecentWin, CoinSide } from '../types';
import { CoinSideIcon } from './CoinSideIcon';

interface RecentWinsSectionProps {
  recentWins: RecentWin[];
  onOpenVerifyModal: (win: RecentWin) => void;
}

export const RecentWinsSection: React.FC<RecentWinsSectionProps> = ({
  recentWins,
  onOpenVerifyModal,
}) => {
  const [sideFilter, setSideFilter] = useState<'ALL' | CoinSide>('ALL');
  const [highRollerOnly, setHighRollerOnly] = useState<boolean>(false);

  // Filter wins
  const filteredWins = recentWins.filter((win) => {
    const matchesSide = sideFilter === 'ALL' || win.side === sideFilter;
    const matchesHighRoller = !highRollerOnly || win.wonValue >= 2000;
    return matchesSide && matchesHighRoller;
  });

  return (
    <div className="space-y-4">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#101118] border border-[#212332] rounded-xl p-3 shadow-md text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSideFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              sideFilter === 'ALL'
                ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                : 'text-zinc-400 hover:text-white bg-[#151622]'
            }`}
          >
            All Wins
          </button>
          <button
            onClick={() => setSideFilter('HEADS')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              sideFilter === 'HEADS'
                ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                : 'text-zinc-400 hover:text-white bg-[#151622]'
            }`}
          >
            <CoinSideIcon side="HEADS" size="xs" />
            <span>Heads</span>
          </button>
          <button
            onClick={() => setSideFilter('TAILS')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              sideFilter === 'TAILS'
                ? 'bg-orange-500 text-black font-extrabold shadow-sm'
                : 'text-zinc-400 hover:text-white bg-[#151622]'
            }`}
          >
            <CoinSideIcon side="TAILS" size="xs" />
            <span>Tails</span>
          </button>
        </div>

        <button
          onClick={() => setHighRollerOnly(!highRollerOnly)}
          className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-all ${
            highRollerOnly
              ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
              : 'bg-[#151622] border-[#252838] text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>High Rollers (2,000+)</span>
        </button>
      </div>

      {/* Recent Wins Table */}
      <div className="bg-[#101118] border border-[#212332] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#151622] border-b border-[#222434] text-zinc-400 uppercase font-bold tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Winner</th>
                <th className="py-3 px-4">Side Won</th>
                <th className="py-3 px-4">Wager</th>
                <th className="py-3 px-4">Won Payout</th>
                <th className="py-3 px-4">AMVGG</th>
                <th className="py-3 px-4 text-right">Provably Fair</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1b1c28]">
              {filteredWins.map((win) => (
                <tr
                  key={win.id}
                  className="hover:bg-[#151622] transition-colors group text-zinc-300"
                >
                  {/* Winner avatar + name */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={win.avatarUrl}
                        alt={win.winner}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-lg border border-zinc-700 object-cover"
                      />
                      <div>
                        <span className="font-bold text-white block">{win.winner}</span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {win.itemDescription || 'Coins'}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Winning Side: Coin Icon */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <CoinSideIcon side={win.side} size="sm" />
                      <span className="font-mono font-bold text-xs text-white">
                        {win.side}
                      </span>
                    </div>
                  </td>

                  {/* Wager */}
                  <td className="py-3 px-4 font-mono text-zinc-400 tabular-nums">
                    {win.betValue.toLocaleString()}
                  </td>

                  {/* Won Value */}
                  <td className="py-3 px-4 font-mono font-black text-amber-400 tabular-nums text-sm">
                    +{win.wonValue.toLocaleString()}
                  </td>

                  {/* AMVGG */}
                  <td className="py-3 px-4 font-mono font-bold text-zinc-200 tabular-nums">
                    {(win.wonValue / 100).toFixed(2)}
                  </td>

                  {/* Verify */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onOpenVerifyModal(win)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#181926] hover:bg-amber-500/20 text-zinc-400 hover:text-amber-400 transition-colors font-mono text-[11px]"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verify</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
