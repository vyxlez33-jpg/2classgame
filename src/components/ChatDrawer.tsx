import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  CloudRain,
  Gift,
  Sparkles,
  Trophy,
  Smile,
  Shield,
  Coins,
} from 'lucide-react';
import { ChatMessage, RobloxUser } from '../types';
import { soundManager } from '../utils/audio';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onClaimRain: (messageId: string, amount: number) => void;
  user: RobloxUser | null;
  onOpenLogin: () => void;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onClaimRain,
  user,
  onOpenLogin,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    if (!user) {
      onOpenLogin();
      return;
    }

    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickEmoji = (emoji: string) => {
    setInputText((prev) => prev + emoji);
  };

  if (!isOpen) return null;

  return (
    <aside className="fixed right-0 top-16 bottom-0 w-full sm:w-80 md:w-96 bg-[#0f1016] border-l border-[#242637] shadow-2xl z-40 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Chat Header */}
      <div className="p-4 bg-[#14151e] border-b border-[#242637] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-white">Bankro Live Chat</h4>
            <span className="text-[11px] text-zinc-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>342 Online</span>
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => {
          // Special Rain Drop message
          if (msg.type === 'rain_drop') {
            const hasClaimed = Boolean(user && msg.meta?.rainClaimedBy?.includes(user.id));
            return (
              <div
                key={msg.id}
                className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-amber-600/20 border border-amber-500/40 rounded-xl p-3 text-center space-y-2 shadow-lg"
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-400">
                  <CloudRain className="w-4 h-4 animate-bounce" />
                  <span>BANKRO RAIN DROP!</span>
                </div>
                <p className="text-xs text-zinc-200">
                  Free{' '}
                  <strong className="text-amber-300 font-mono">
                    {msg.meta?.rainAmount || 50} Coins
                  </strong>{' '}
                  for active players!
                </p>
                <button
                  onClick={() => {
                    if (!user) {
                      onOpenLogin();
                      return;
                    }
                    if (!hasClaimed) {
                      onClaimRain(msg.id, msg.meta?.rainAmount || 50);
                    }
                  }}
                  disabled={hasClaimed}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    hasClaimed
                      ? 'bg-zinc-800 text-zinc-500 cursor-default'
                      : 'bg-amber-400 hover:bg-amber-300 text-black shadow-md'
                  }`}
                >
                  {hasClaimed ? 'Claimed ✓' : 'Claim +50 Coins'}
                </button>
              </div>
            );
          }

          // System Win Announcement
          if (msg.type === 'system_win') {
            const isHeads = msg.meta?.side === 'HEADS';
            return (
              <div
                key={msg.id}
                className="bg-[#171824] border border-[#27293d] rounded-xl p-2.5 text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="font-bold text-amber-400 flex items-center gap-1">
                    <Trophy className="w-3 h-3" />
                    <span>SYSTEM WIN ALERT</span>
                  </span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="text-zinc-200">
                  <strong className="text-white">{msg.user.username}</strong> won{' '}
                  <span className="font-mono font-bold text-amber-400 tabular-nums">
                    +{msg.meta?.wonValue?.toLocaleString()} Coins
                  </span>{' '}
                  on{' '}
                  <span
                    className={`font-mono font-bold px-1 rounded ${
                      isHeads ? 'bg-amber-500/20 text-amber-400' : 'bg-orange-500/20 text-orange-400'
                    }`}
                  >
                    {msg.meta?.side}
                  </span>
                  !
                </div>
              </div>
            );
          }

          // Standard User Chat
          return (
            <div key={msg.id} className="space-y-0.5 text-xs">
              <div className="flex items-center gap-1.5">
                <img
                  src={msg.user.avatarUrl}
                  alt={msg.user.username}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full border border-zinc-700 object-cover"
                />
                <span className="font-bold text-zinc-200 hover:underline cursor-pointer">
                  {msg.user.username}
                </span>
                {msg.user.role === 'mod' && (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold">
                    MOD
                  </span>
                )}
                {msg.user.role === 'high_roller' && (
                  <span className="text-[9px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">
                    VIP
                  </span>
                )}
                <span className="text-[10px] text-zinc-500 ml-auto font-mono">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-zinc-300 pl-6 break-words leading-relaxed">{msg.text}</p>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Emojis */}
      <div className="px-4 py-1.5 bg-[#14151e] border-t border-[#222435] flex items-center gap-2 overflow-x-auto">
        {['🔥', '👑', '💰', '🪙', '🚀', '🎉', '🍀'].map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleQuickEmoji(emoji)}
            className="text-sm p-1 rounded hover:bg-zinc-800 transition-colors"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Chat Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-[#111218] border-t border-[#242637]">
        {user ? (
          <div className="relative">
            <input
              type="text"
              placeholder="Send message to Bankro community..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full bg-[#181924] border border-[#2a2d40] focus:border-amber-500 rounded-xl py-2.5 pl-3.5 pr-10 text-xs text-white placeholder-zinc-500 outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="absolute right-2 top-2 p-1.5 rounded-lg bg-amber-400 text-black hover:bg-amber-300 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            className="w-full py-2.5 px-3 rounded-xl bg-[#191b26] hover:bg-[#222435] text-amber-400 text-xs font-bold border border-amber-500/30 transition-all text-center block"
          >
            Login with Roblox to Chat
          </button>
        )}
      </form>
    </aside>
  );
};
