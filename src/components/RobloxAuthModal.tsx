import React, { useState } from 'react';
import { User, Check, X, ArrowRight } from 'lucide-react';
import { RobloxUser } from '../types';
import { DEFAULT_STARTER_INVENTORY } from '../data/adoptMePets';

interface RobloxAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthorize: (user: RobloxUser) => void;
}

const PRESET_ACCOUNTS = [
  {
    username: 'AdoptMeKing_99',
    robloxId: '109284721',
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=200&q=80',
    balance: 14500,
  },
  {
    username: 'VyxlezPro',
    robloxId: '298471203',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    balance: 8200,
  },
  {
    username: 'NeonShadowMaster',
    robloxId: '482910471',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    balance: 25000,
  },
];

export const RobloxAuthModal: React.FC<RobloxAuthModalProps> = ({
  isOpen,
  onClose,
  onAuthorize,
}) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [customUsername, setCustomUsername] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);

  if (!isOpen) return null;

  const handleAuthorize = () => {
    let userToAuth: RobloxUser;

    if (isCustomMode && customUsername.trim()) {
      const cleanUser = customUsername.trim();
      userToAuth = {
        id: `user-${Date.now()}`,
        username: cleanUser,
        displayName: cleanUser,
        robloxId: `${Math.floor(100000000 + Math.random() * 900000000)}`,
        avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanUser}&backgroundColor=18181b`,
        balance: 5000,
        inventory: [...DEFAULT_STARTER_INVENTORY],
        stats: {
          coinflipsPlayed: 0,
          totalWon: 0,
          totalLost: 0,
          bestWin: 0,
          winStreak: 0,
        },
      };
    } else {
      const preset = PRESET_ACCOUNTS[selectedPreset];
      userToAuth = {
        id: `user-${preset.robloxId}`,
        username: preset.username,
        displayName: preset.username,
        robloxId: preset.robloxId,
        avatarUrl: preset.avatarUrl,
        balance: preset.balance,
        inventory: [...DEFAULT_STARTER_INVENTORY],
        stats: {
          coinflipsPlayed: 14,
          totalWon: 28400,
          totalLost: 13900,
          bestWin: 12500,
          winStreak: 3,
        },
      };
    }

    onAuthorize(userToAuth);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-[#111217] border border-[#262838] rounded-xl overflow-hidden shadow-2xl relative text-zinc-100 animate-in fade-in zoom-in-95 duration-150">
        {/* Roblox Top Header */}
        <div className="bg-[#171821] px-5 py-3.5 border-b border-[#262838] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center transform -rotate-12 shadow-sm">
              <div className="w-2 h-2 bg-[#171821] rounded-xs" />
            </div>
            <span className="text-xs font-bold tracking-wide text-white uppercase">
              Authorize Roblox Account
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-md hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold font-display text-white">
              Connect to <span className="text-amber-400">Bankro</span>
            </h3>
            <p className="text-xs text-zinc-400">
              Access your Adopt Me pets and start coinflips immediately.
            </p>
          </div>

          {/* Account Selector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
              <span>Choose Account</span>
              <button
                type="button"
                onClick={() => setIsCustomMode(!isCustomMode)}
                className="text-amber-400 hover:text-amber-300 transition-colors font-semibold"
              >
                {isCustomMode ? 'Pick Verified Account' : '+ Custom Username'}
              </button>
            </div>

            {isCustomMode ? (
              <div className="relative">
                <User className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Enter your Roblox username..."
                  value={customUsername}
                  onChange={(e) => setCustomUsername(e.target.value)}
                  className="w-full bg-[#161722] border border-[#2a2c3d] focus:border-amber-500 rounded-lg py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-500 outline-none transition-colors"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                {PRESET_ACCOUNTS.map((acc, index) => {
                  const isSelected = selectedPreset === index;
                  return (
                    <button
                      key={acc.username}
                      type="button"
                      onClick={() => setSelectedPreset(index)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left transition-all ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-sm'
                          : 'bg-[#151620] border-[#232533] text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={acc.avatarUrl}
                          alt={acc.username}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full border border-zinc-700 object-cover"
                        />
                        <div>
                          <span className="text-xs font-bold text-white block">
                            {acc.username}
                          </span>
                          <span className="text-[10px] text-zinc-500">ID: {acc.robloxId}</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-amber-400 tabular-nums">
                        {acc.balance.toLocaleString()} R$
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-2">
            <button
              onClick={handleAuthorize}
              disabled={isCustomMode && !customUsername.trim()}
              className="w-full py-2.5 px-4 rounded-lg font-bold text-xs bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black shadow-md shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <span>Authorize & Play</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="w-full py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
