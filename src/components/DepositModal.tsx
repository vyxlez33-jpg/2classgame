import React, { useState } from 'react';
import { X, Coins, Sparkles, Plus, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { RobloxUser } from '../types';
import { soundManager } from '../utils/audio';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: RobloxUser | null;
  onUpdateUser: (updatedUser: RobloxUser) => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen || !user) return null;

  const handleDeposit = () => {
    const amountToAdd = customAmount ? parseInt(customAmount, 10) : selectedAmount;
    if (isNaN(amountToAdd) || amountToAdd <= 0) return;

    setIsDepositing(true);
    setTimeout(() => {
      soundManager.playWin();
      onUpdateUser({
        ...user,
        balance: user.balance + amountToAdd,
      });
      setIsDepositing(false);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-[#111217] border border-[#272938] rounded-2xl overflow-hidden shadow-2xl text-zinc-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-[#171822] px-6 py-4 border-b border-[#272938] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <h3 className="font-display font-bold text-base text-white">Deposit Bankro Coins</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs">
          {success ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-lg text-white">Deposit Successful!</h4>
              <p className="text-zinc-400">Your Bankro balance has been credited.</p>
            </div>
          ) : (
            <>
              <div>
                <span className="text-zinc-400 block mb-2 font-semibold">Select Deposit Package</span>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { amount: 1000, label: '1,000 Coins', amvgg: '10.00 AMVGG' },
                    { amount: 2500, label: '2,500 Coins', amvgg: '25.00 AMVGG' },
                    { amount: 5000, label: '5,000 Coins', amvgg: '50.00 AMVGG' },
                    { amount: 15000, label: '15,000 Coins', amvgg: '150.00 AMVGG' },
                  ].map((pkg) => (
                    <button
                      key={pkg.amount}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(pkg.amount);
                        setCustomAmount('');
                      }}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedAmount === pkg.amount && !customAmount
                          ? 'bg-amber-500/20 border-amber-500 text-white shadow-sm'
                          : 'bg-[#161822] border-[#252838] text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <span className="font-mono font-bold text-amber-400 text-sm block">
                        +{pkg.amount.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-zinc-400">{pkg.amvgg}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-zinc-400 block mb-1 font-semibold">Or Enter Custom Amount</span>
                <input
                  type="number"
                  placeholder="e.g. 10000"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-[#161822] border border-[#2b2e40] focus:border-amber-500 rounded-xl py-2.5 px-3 font-mono font-bold text-white text-sm outline-none transition-colors"
                />
              </div>

              <div className="bg-[#161822] rounded-xl p-3 border border-[#252838] flex items-center justify-between text-zinc-300">
                <span>Current Balance:</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {user.balance.toLocaleString()} Coins
                </span>
              </div>

              <button
                onClick={handleDeposit}
                disabled={isDepositing}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-500 hover:from-amber-300 hover:to-orange-400 font-bold text-black text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isDepositing ? (
                  <span>Processing Roblox Deposit...</span>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Instant Deposit (Free Sandbox)</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
