import React from 'react';
import { TrendingUp } from 'lucide-react';
import { RecentWin } from '../types';
import { CoinSideIcon } from './CoinSideIcon';

interface RecentWinsTickerProps {
  recentWins: RecentWin[];
  onSelectWin?: (win: RecentWin) => void;
}

export const RecentWinsTicker: React.FC<RecentWinsTickerProps> = ({
  recentWins,
  onSelectWin,
}) => {
  return (
    <div className="w-full bg-[#0a0a0f] border-b border-[#1b1c24] py-1.5 px-3 overflow-hidden">
      <div className="w-full flex items-center gap-2.5">
        {/* Ticker Title */}
        <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-bold text-amber-400 uppercase tracking-wider pr-2.5 border-r border-zinc-800">
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">LIVE WINS</span>
        </div>

        {/* Horizontal Wins Feed */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
          {recentWins.slice(0, 10).map((win) => (
            <button
              key={win.id}
              onClick={() => onSelectWin?.(win)}
              className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#12131b] border border-[#20212e] hover:border-amber-500/40 shrink-0 transition-all text-left text-xs group"
            >
              <img
                src={win.avatarUrl}
                alt={win.winner}
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded-full border border-zinc-700 object-cover"
              />
              <span className="font-semibold text-zinc-300 group-hover:text-white truncate max-w-[85px]">
                {win.winner}
              </span>

              {/* Side Won Coin Icon */}
              <CoinSideIcon side={win.side} size="xs" />

              {/* Won Value */}
              <span className="font-mono font-bold text-amber-400 tabular-nums text-xs">
                +{win.wonValue.toLocaleString()}{' '}
                <span className="text-[10px] text-zinc-500 font-normal">
                  ({(win.wonValue / 100).toFixed(1)})
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
