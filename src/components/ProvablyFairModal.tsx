import React from 'react';
import { X, ShieldCheck, Copy, Check } from 'lucide-react';
import { RecentWin } from '../types';
import { CoinSideIcon } from './CoinSideIcon';

interface ProvablyFairModalProps {
  isOpen: boolean;
  onClose: () => void;
  win: RecentWin | null;
}

export const ProvablyFairModal: React.FC<ProvablyFairModalProps> = ({
  isOpen,
  onClose,
  win,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !win) return null;

  const copyHash = () => {
    navigator.clipboard.writeText(win.provablyFairHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#111218] border border-[#262838] rounded-xl overflow-hidden shadow-2xl text-zinc-100 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#161722] px-5 py-3.5 border-b border-[#262838] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="font-display font-bold text-sm text-white">
              Provably Fair Verification
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 space-y-4 text-xs">
          <div className="bg-[#151620] rounded-xl p-3.5 border border-[#222432] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-zinc-500 uppercase font-bold text-[10px] block">Winner</span>
                <span className="font-bold text-white text-xs">{win.winner}</span>
              </div>
              <div className="text-right">
                <span className="text-zinc-500 uppercase font-bold text-[10px] block">
                  Winning Side
                </span>
                <div className="flex items-center gap-1.5 justify-end mt-0.5">
                  <CoinSideIcon side={win.side} size="xs" />
                  <span className="font-mono font-bold text-white">{win.side}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 uppercase font-bold text-[10px] block">
                  SHA-256 Hash
                </span>
                <button
                  onClick={copyHash}
                  className="text-amber-400 hover:text-amber-300 flex items-center gap-1 text-[11px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="font-mono text-zinc-300 bg-[#0c0d12] p-2 rounded-lg border border-zinc-800 break-all select-all mt-1 text-[11px]">
                {win.provablyFairHash}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
