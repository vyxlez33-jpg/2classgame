import React, { useState } from 'react';
import { Sparkles, Shield, Flame, Gem, Feather, PawPrint } from 'lucide-react';
import { PetRarity, PetVariant } from '../types';

interface PetImageProps {
  image?: string;
  name: string;
  rarity?: PetRarity;
  variant?: PetVariant;
  color?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const PetImage: React.FC<PetImageProps> = ({
  image,
  name,
  rarity = 'Legendary',
  variant = 'FR',
  color = '#f59e0b',
  className = '',
  size = 'md',
}) => {
  const [hasError, setHasError] = useState(false);

  const getRarityGlow = (r: PetRarity) => {
    switch (r) {
      case 'Legendary':
        return 'from-amber-500/20 via-orange-500/10 to-transparent border-amber-500/30';
      case 'Ultra-Rare':
        return 'from-purple-500/20 via-pink-500/10 to-transparent border-purple-500/30';
      case 'Rare':
        return 'from-blue-500/20 via-cyan-500/10 to-transparent border-blue-500/30';
      case 'Uncommon':
        return 'from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-500/30';
      default:
        return 'from-zinc-500/20 via-zinc-600/10 to-transparent border-zinc-700/40';
    }
  };

  const getVariantBadge = (v?: PetVariant) => {
    if (!v || v === 'Regular') return null;
    if (v === 'MFR') {
      return (
        <span className="absolute top-1.5 left-1.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 text-black shadow-sm">
          MFR
        </span>
      );
    }
    if (v === 'NFR') {
      return (
        <span className="absolute top-1.5 left-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-400 text-black shadow-sm">
          NFR
        </span>
      );
    }
    return (
      <span className="absolute top-1.5 left-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-400 text-black shadow-sm">
        FR
      </span>
    );
  };

  const getPetIcon = (n: string) => {
    const lower = n.toLowerCase();
    if (lower.includes('dragon')) return <Flame className="w-8 h-8 text-orange-400 drop-shadow" />;
    if (lower.includes('owl') || lower.includes('parrot') || lower.includes('crow'))
      return <Feather className="w-8 h-8 text-amber-300 drop-shadow" />;
    if (lower.includes('unicorn') || lower.includes('cannon'))
      return <Gem className="w-8 h-8 text-pink-400 drop-shadow" />;
    if (lower.includes('giraffe') || lower.includes('dog') || lower.includes('cow'))
      return <PawPrint className="w-8 h-8 text-yellow-400 drop-shadow" />;
    return <Sparkles className="w-8 h-8 text-amber-400 drop-shadow" />;
  };

  const sizeClasses = {
    sm: 'w-14 h-14',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-40 h-40',
  }[size];

  // If local image exists or valid image and hasn't errored
  const useImage = Boolean(image && !hasError);

  return (
    <div
      className={`relative ${sizeClasses} rounded-xl overflow-hidden bg-[#13131a] border border-[#262635] flex items-center justify-center p-1.5 shadow-inner ${className}`}
    >
      {/* Background ambient radial glow */}
      <div
        className="absolute inset-0 bg-radial from-amber-500/10 to-transparent pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${color}25 0%, transparent 70%)`,
        }}
      />

      {useImage ? (
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-contain rounded-lg relative z-10 transition-transform duration-300 hover:scale-105"
        />
      ) : (
        /* Resilient Zero-Broken-Image Fallback Card */
        <div className="w-full h-full flex flex-col items-center justify-center relative z-10 text-center p-1">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5 backdrop-blur-sm">
            {getPetIcon(name)}
          </div>
          <span className="text-[10px] font-bold text-zinc-300 truncate max-w-full mt-1">
            {name.split(' ')[0]}
          </span>
        </div>
      )}

      {/* Rarity & Variant Tag */}
      {getVariantBadge(variant)}
    </div>
  );
};
