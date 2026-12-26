import React, { useState } from 'react';
import {
  Search,
  Coins,
  ShoppingBag,
  ArrowUpDown,
  Check,
} from 'lucide-react';
import { PetItem, PetVariant, RobloxUser } from '../types';
import { ADOPT_ME_PETS, createPetInstance, getPetValue } from '../data/adoptMePets';
import { PetImage } from './PetImage';
import { soundManager } from '../utils/audio';

interface ShopSectionProps {
  user: RobloxUser | null;
  onOpenLogin: () => void;
  onUpdateUser: (updatedUser: RobloxUser) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  user,
  onOpenLogin,
  onUpdateUser,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<string>('All');
  const [selectedVariant, setSelectedVariant] = useState<PetVariant>('FR');
  const [sortBy, setSortBy] = useState<'value_desc' | 'value_asc' | 'demand'>('value_desc');
  const [purchaseNotification, setPurchaseNotification] = useState<string | null>(null);

  const filteredPets = ADOPT_ME_PETS.filter((pet) => {
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRarity = selectedRarity === 'All' || pet.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  }).sort((a, b) => {
    const valA = getPetValue(a, selectedVariant);
    const valB = getPetValue(b, selectedVariant);
    if (sortBy === 'value_desc') return valB - valA;
    if (sortBy === 'value_asc') return valA - valB;
    if (sortBy === 'demand') {
      const demandScore = { Insane: 4, High: 3, Decent: 2, Medium: 1, Low: 0 };
      return demandScore[b.demand] - demandScore[a.demand];
    }
    return 0;
  });

  const handleBuyPet = (pet: PetItem) => {
    if (!user) {
      onOpenLogin();
      return;
    }

    const valueInAmvgg = getPetValue(pet, selectedVariant);
    const costInCoins = Math.round(valueInAmvgg * 100);

    if (user.balance < costInCoins) {
      alert(`Insufficient balance! You need ${costInCoins.toLocaleString()} Coins to buy this pet.`);
      return;
    }

    const newPetInstance = createPetInstance(pet.id, selectedVariant);
    if (!newPetInstance) return;

    soundManager.playWin();

    onUpdateUser({
      ...user,
      balance: user.balance - costInCoins,
      inventory: [newPetInstance, ...user.inventory],
    });

    setPurchaseNotification(
      `Purchased ${pet.name} (${selectedVariant}) for ${costInCoins.toLocaleString()} Coins!`
    );

    setTimeout(() => {
      setPurchaseNotification(null);
    }, 3500);
  };

  return (
    <div className="space-y-4">
      {/* Notification Toast */}
      {purchaseNotification && (
        <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-semibold shadow-md">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{purchaseNotification}</span>
          </div>
          <button
            onClick={() => setPurchaseNotification(null)}
            className="text-emerald-400 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Filter and Variant Selector Bar */}
      <div className="bg-[#101118] border border-[#212332] rounded-xl p-3 sm:p-4 shadow-md space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search Adopt Me pets (Shadow, Bat, Cow)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#151622] border border-[#262838] focus:border-amber-500 rounded-lg py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-500 outline-none transition-colors"
            />
          </div>

          {/* Variant Selector Tabs */}
          <div className="flex items-center gap-1 p-0.5 bg-[#151622] rounded-lg border border-[#262838] text-xs font-semibold shrink-0 overflow-x-auto">
            {(['Regular', 'FR', 'NFR', 'MFR'] as PetVariant[]).map((v) => {
              const isActive = selectedVariant === v;
              return (
                <button
                  key={v}
                  onClick={() => {
                    setSelectedVariant(v);
                    soundManager.playClick();
                  }}
                  className={`px-3 py-1 rounded-md transition-all ${
                    isActive
                      ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {v}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#151622] border border-[#262838] text-zinc-200 rounded-lg px-2.5 py-1 text-xs outline-none focus:border-amber-500"
            >
              <option value="value_desc">Value: High to Low</option>
              <option value="value_asc">Value: Low to High</option>
              <option value="demand">Highest Demand</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pet Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {filteredPets.map((pet) => {
          const value = getPetValue(pet, selectedVariant);
          const coinPrice = Math.round(value * 100);
          const canAfford = user && user.balance >= coinPrice;

          return (
            <div
              key={pet.id}
              className="bg-[#101118] border border-[#212332] hover:border-amber-500/40 rounded-xl p-3 shadow-md flex flex-col justify-between transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-zinc-500 font-medium">{pet.rarity}</span>
                  <span className="font-mono font-bold text-amber-400">{pet.demand}</span>
                </div>

                <div className="flex justify-center py-1">
                  <PetImage
                    image={pet.image}
                    name={pet.name}
                    variant={selectedVariant}
                    rarity={pet.rarity}
                    color={pet.color}
                    size="md"
                    className="group-hover:scale-105 transition-transform"
                  />
                </div>

                <div>
                  <h4 className="font-display font-bold text-xs text-white truncate">
                    {pet.name}
                  </h4>
                  <div className="flex items-center justify-between mt-1 text-[11px] font-mono">
                    <span className="font-black text-amber-400 tabular-nums">
                      {value.toFixed(1)} AMVGG
                    </span>
                    <span className="text-zinc-500 tabular-nums">{coinPrice} R$</span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 mt-2.5 border-t border-[#1c1d28]">
                <button
                  onClick={() => handleBuyPet(pet)}
                  className={`w-full py-1.5 px-2 rounded-lg font-bold text-xs transition-all ${
                    canAfford
                      ? 'bg-amber-400 hover:bg-amber-300 text-black shadow-sm'
                      : 'bg-[#161722] text-zinc-400 border border-[#242636]'
                  }`}
                >
                  {canAfford ? 'Buy' : user ? 'Not Enough' : 'Login'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
