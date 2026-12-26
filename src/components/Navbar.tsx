import React, { useState } from 'react';
import {
  Coins,
  Volume2,
  VolumeX,
  MessageSquare,
  LogOut,
  ChevronDown,
  Layers,
  Flame,
  Plus,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { RobloxUser } from '../types';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  activeTab: 'coinflip' | 'shop' | 'recent_wins' | 'inventory';
  setActiveTab: (tab: 'coinflip' | 'shop' | 'recent_wins' | 'inventory') => void;
  user: RobloxUser | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenDeposit: () => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  unreadChatCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenLogin,
  onLogout,
  onOpenDeposit,
  isChatOpen,
  setIsChatOpen,
  unreadChatCount = 0,
}) => {
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleSound = () => {
    const next = soundManager.toggleMuted();
    setIsMuted(next);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0f]/95 backdrop-blur-md border-b border-[#1f2029]">
      <div className="w-full px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Brand + Navigation Tabs */}
        <div className="flex items-center gap-3 sm:gap-6 min-w-0">
          {/* Logo */}
          <button
            onClick={() => {
              setActiveTab('coinflip');
              soundManager.playClick();
            }}
            className="flex items-center gap-2 shrink-0 group outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 p-0.5 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0e0f14] rounded-[6px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-amber-400" />
              </div>
            </div>
            <span className="font-display font-black text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-orange-500">
              BANKRO
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2 text-xs font-bold overflow-x-auto no-scrollbar">
            <button
              onClick={() => {
                setActiveTab('coinflip');
                soundManager.playClick();
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === 'coinflip'
                  ? 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              Coinflip
            </button>

            <button
              onClick={() => {
                setActiveTab('shop');
                soundManager.playClick();
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === 'shop'
                  ? 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <span>Shop</span>
              <span className="hidden sm:inline text-[9px] font-mono px-1 py-0.2 rounded bg-amber-500/20 text-amber-300">
                AMVGG
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab('recent_wins');
                soundManager.playClick();
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === 'recent_wins'
                  ? 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              Recent Wins
            </button>

            {user && (
              <button
                onClick={() => {
                  setActiveTab('inventory');
                  soundManager.playClick();
                }}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1 ${
                  activeTab === 'inventory'
                    ? 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                }`}
              >
                <span>My Pets</span>
                <span className="text-[10px] font-mono px-1 rounded bg-zinc-800 text-zinc-300">
                  {user.inventory.length}
                </span>
              </button>
            )}
          </nav>
        </div>

        {/* Right: Actions, Balance, Chat Toggle, Roblox Profile */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="p-2 rounded-lg text-zinc-400 hover:text-amber-400 hover:bg-zinc-800/50 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Chat Toggle */}
          <button
            onClick={() => {
              setIsChatOpen(!isChatOpen);
              soundManager.playClick();
            }}
            className={`relative p-2 rounded-lg transition-colors ${
              isChatOpen
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            {unreadChatCount > 0 && !isChatOpen && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-white font-mono text-[9px] font-bold flex items-center justify-center">
                {unreadChatCount > 9 ? '9+' : unreadChatCount}
              </span>
            )}
          </button>

          {user ? (
            /* Logged in User Bar */
            <div className="relative flex items-center gap-1.5">
              {/* Balance Box */}
              <div className="flex items-center bg-[#13141c] border border-[#232535] rounded-lg p-0.5 shadow-inner">
                <button
                  onClick={onOpenDeposit}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 tabular-nums"
                  title="Click to deposit coins"
                >
                  <Coins className="w-3.5 h-3.5 text-amber-400" />
                  <span>{user.balance.toLocaleString()}</span>
                </button>
                <button
                  onClick={onOpenDeposit}
                  className="p-1 rounded bg-amber-400 text-black hover:bg-amber-300 transition-colors"
                  title="Add coins"
                >
                  <Plus className="w-3 h-3 stroke-[3]" />
                </button>
              </div>

              {/* Profile Avatar Trigger */}
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-1.5 p-1 rounded-lg hover:bg-zinc-800/50 transition-colors"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.username}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-lg border border-amber-500/40 object-cover"
                />
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400 hidden sm:inline" />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <div className="absolute right-0 top-10 w-52 bg-[#12131b] border border-[#282a3a] rounded-xl shadow-2xl p-2 z-40 text-xs space-y-1.5 animate-in fade-in duration-150">
                    <div className="px-2.5 py-2 border-b border-zinc-800/80">
                      <div className="text-white font-bold truncate">{user.username}</div>
                      <div className="text-[10px] text-zinc-400">ID: {user.robloxId}</div>
                      <div className="text-[11px] text-amber-400 font-mono mt-0.5">
                        ≈ {(user.balance / 100).toFixed(2)} AMVGG
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab('inventory');
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                    >
                      <span>My Adopt Me Pets</span>
                      <span className="font-mono text-zinc-400">{user.inventory.length}</span>
                    </button>

                    <button
                      onClick={() => {
                        onOpenDeposit();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-zinc-800 text-amber-400 transition-colors font-medium"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Deposit Coins</span>
                    </button>

                    <button
                      onClick={() => {
                        onLogout();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-rose-500/10 text-rose-400 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Login with Roblox button */
            <button
              onClick={() => {
                soundManager.playClick();
                onOpenLogin();
              }}
              className="px-3 sm:px-4 py-1.5 text-xs font-bold text-black bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 rounded-lg shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
            >
              <div className="w-3.5 h-3.5 bg-black rounded-xs flex items-center justify-center transform -rotate-12">
                <div className="w-1 h-1 bg-amber-400 rounded-xs" />
              </div>
              <span className="whitespace-nowrap">Login with Roblox</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
