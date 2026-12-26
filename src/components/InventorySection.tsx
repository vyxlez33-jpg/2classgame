import React, { useState } from 'react';
import { Layers, Coins, Sparkles, Flame, DollarSign, ArrowRight, ShoppingBag } from 'lucide-react';
import { PetInstance, RobloxUser } from '../types';
import { PetImage } from './PetImage';
import { soundManager } from '../utils/audio';

interface InventorySectionProps {
  user: RobloxUser | null;
  onOpenLogin: () => void;
  onOpenShop: () => void;
  onOpenCoinflip: () => void;
  onUpdateUser: (updatedUser: RobloxUser) => void;
}

export const InventorySection: React.FC<InventorySectionProps> = ({
  user,
  onOpenLogin,
  onOpenShop,
  onOpenCoinflip,
  onUpdateUser,
}) => {
  const [filterRarity, setFilterRarity] = useState<string>('All');

  if (!user) {
    return (
      <div className="bg-[#12131b] border border-[#232535] rounded-2xl p-12 text-center shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/20">
          <Layers className="w-8 h-8" />
        </div>
        <div className="max-w-md mx-auto space-y-2">
          <h3 className="font-display font-bold text-2xl text-white">
            Roblox Pet Inventory Locked
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Authorize with Roblox to view your Adopt Me pets, check real-time AMVGG value, and
            wager on Coinflip.
          </p>
        </div>
        <button
          onClick={onOpenLogin}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 font-bold text-black text-sm shadow-lg shadow-amber-500/20"
        >
          Login with Roblox
        </button>
      </div>
    );
  }

  const totalInventoryValue = user.inventory.reduce((sum, p) => sum + p.value, 0);

  const handleSellPet = (pet: PetInstance) => {
    const coinPayout = Math.round(pet.value * 95); // 95% cashout value
    const confirmed = window.confirm(
      `Sell ${pet.name} (${pet.variant}) for ${coinPayout.toLocaleString()} Bankro Coins?`
    );
    if (!confirmed) return;

    soundManager.playWin();

    onUpdateUser({
      ...user,
      balance: user.balance + coinPayout,
      inventory: user.inventory.filter((p) => p.instanceId !== pet.instanceId),
    });
  };

  const filteredInventory = user.inventory.filter(
    (pet) => filterRarity === 'All' || pet.rarity === filterRarity
  );

  return (
    <div className="space-y-8">
      {/* Inventory Header */}
      <div className="bg-[#12131b] border border-[#232535] rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <Layers className="w-4 h-4 text-amber-400" />
              <span className="uppercase tracking-wider">SYNCED WITH ADOPT ME INVENTORY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
              My <span className="text-amber-400">Pet Collection</span>
            </h2>
            <p className="text-xs text-zinc-300">
              {user.username} · {user.inventory.length} Verified Adopt Me Pets
            </p>
          </div>

          {/* Total Net Worth Card */}
          <div className="flex items-center gap-6 bg-[#181a24] border border-[#2b2e40] rounded-xl p-4 shrink-0">
            <div>
              <span className="text-[11px] text-zinc-400 uppercase font-bold block">
                Total AMVGG Value
              </span>
              <span className="text-xl font-mono font-black text-amber-400 tabular-nums">
                {totalInventoryValue.toFixed(2)}
              </span>
            </div>
            <div className="h-8 w-px bg-zinc-800" />
            <div>
              <span className="text-[11px] text-zinc-400 uppercase font-bold block">
                Coins Equivalent
              </span>
              <span className="text-xl font-mono font-black text-white tabular-nums">
                {Math.round(totalInventoryValue * 100).toLocaleString()} R$
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#12131b] border border-[#232535] rounded-2xl p-4 shadow-xl text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-400 font-medium mr-1">Rarity:</span>
          {['All', 'Legendary', 'Ultra-Rare', 'Rare'].map((r) => (
            <button
              key={r}
              onClick={() => setFilterRarity(r)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterRarity === r
                  ? 'bg-amber-400 text-black font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenShop}
            className="px-3.5 py-1.5 rounded-xl bg-[#191b26] hover:bg-[#222435] border border-[#2c2f42] text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            <span>Shop More Pets</span>
          </button>
          <button
            onClick={onOpenCoinflip}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 font-bold text-black shadow-md flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Wager on Coinflip</span>
          </button>
        </div>
      </div>

      {/* Inventory Grid */}
      {filteredInventory.length === 0 ? (
        <div className="bg-[#12131b] border border-[#232535] rounded-2xl p-12 text-center text-zinc-400 space-y-3">
          <p className="text-sm">No pets match this filter.</p>
          <button
            onClick={onOpenShop}
            className="px-4 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs"
          >
            Browse Adopt Me Shop
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredInventory.map((pet) => (
            <div
              key={pet.instanceId}
              className="bg-[#12131b] border border-[#232535] hover:border-amber-500/40 rounded-2xl p-4 shadow-lg flex flex-col justify-between transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-zinc-400">{pet.rarity}</span>
                  <span className="font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                    {pet.demand} Demand
                  </span>
                </div>

                <div className="flex justify-center py-2">
                  <PetImage
                    image={pet.image}
                    name={pet.name}
                    variant={pet.variant}
                    rarity={pet.rarity}
                    size="lg"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div>
                  <h4 className="font-display font-bold text-base text-white">{pet.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {pet.value.toFixed(2)} AMVGG
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      (≈ {Math.round(pet.value * 100).toLocaleString()} Coins)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#202230] flex items-center gap-2">
                <button
                  onClick={() => handleSellPet(pet)}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-[#181a24] hover:bg-rose-500/20 hover:text-rose-400 text-zinc-400 border border-[#27293a] transition-colors"
                >
                  Quick Sell
                </button>
                <button
                  onClick={onOpenCoinflip}
                  className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors"
                >
                  Bet on Flip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
