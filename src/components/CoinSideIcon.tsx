import React from 'react';
import { CoinSide } from '../types';

interface CoinSideIconProps {
  side: CoinSide;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  showLabel?: boolean;
  active?: boolean;
}

export const CoinSideIcon: React.FC<CoinSideIconProps> = ({
  side,
  size = 'md',
  className = '',
  showLabel = false,
  active = false,
}) => {
  const isHeads = side === 'HEADS';

  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
    '2xl': 'w-32 h-32',
  }[size];

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div
        className={`relative ${sizeClasses} rounded-full flex items-center justify-center shrink-0 shadow-md transition-transform duration-200 select-none ${
          isHeads
            ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 border border-amber-200/90 shadow-amber-500/30'
            : 'bg-gradient-to-b from-orange-400 via-orange-500 to-amber-700 border border-orange-300/90 shadow-orange-500/30'
        } ${active ? 'scale-105 ring-2 ring-white/80' : ''}`}
      >
        {/* Inner Coin Rim */}
        <div className="w-[84%] h-[84%] rounded-full border border-black/20 flex items-center justify-center bg-black/5 shadow-inner">
          {isHeads ? (
            /* HEADS ICON: Clean Crown / Lion Head silhouette */
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#18181b"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[68%] h-[68%] drop-shadow-sm"
            >
              <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" fill="#18181b" />
              <circle cx="12" cy="18" r="1.5" fill="#18181b" />
            </svg>
          ) : (
            /* TAILS ICON: Clean Dragon/Pet Tail swoosh with star */
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#18181b"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[68%] h-[68%] drop-shadow-sm"
            >
              <path
                d="M4 18c2-4 5-7 10-7 2 0 4-1 5-3-1 4-3 7-7 8-3 1-6 2-8 2z"
                fill="#18181b"
              />
              <path d="M19 5l1.5 3 3 1.5-3 1.5L19 14l-1.5-3-3-1.5 3-1.5L19 5z" fill="#18181b" />
            </svg>
          )}
        </div>
      </div>

      {showLabel && (
        <span
          className={`font-mono font-black tracking-wider text-xs ${
            isHeads ? 'text-amber-400' : 'text-orange-400'
          }`}
        >
          {side}
        </span>
      )}
    </div>
  );
};
