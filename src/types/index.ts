export type CoinSide = 'HEADS' | 'TAILS';

export type PetVariant = 'Regular' | 'FR' | 'NFR' | 'MFR';

export type PetRarity = 'Common' | 'Uncommon' | 'Rare' | 'Ultra-Rare' | 'Legendary';

export type PetDemand = 'Insane' | 'High' | 'Decent' | 'Medium' | 'Low';

export interface PetItem {
  id: string;
  name: string;
  rarity: PetRarity;
  category: 'Pet' | 'Egg' | 'Item';
  demand: PetDemand;
  image: string;
  baseValue: number;
  frValue: number;
  nfrValue: number;
  mfrValue: number;
  color: string;
  releaseInfo: string;
}

export interface PetInstance {
  instanceId: string;
  petId: string;
  name: string;
  variant: PetVariant;
  value: number;
  image: string;
  rarity: PetRarity;
  demand: PetDemand;
}

export interface RobloxUser {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  robloxId: string;
  balance: number; // In Bankro coins / AMVGG value points (1 AMVGG = 100 Bankro Coins)
  inventory: PetInstance[];
  stats: {
    coinflipsPlayed: number;
    totalWon: number;
    totalLost: number;
    bestWin: number;
    winStreak: number;
  };
}

export interface CoinflipGame {
  id: string;
  creator: {
    username: string;
    avatarUrl: string;
    robloxId: string;
  };
  creatorSide: CoinSide;
  opponent?: {
    username: string;
    avatarUrl: string;
    robloxId: string;
  };
  wagerValue: number;
  wagerItems?: PetInstance[];
  status: 'waiting' | 'flipping' | 'completed';
  winner?: {
    username: string;
    avatarUrl: string;
    side: CoinSide;
  };
  winningSide?: CoinSide;
  createdAt: number;
  provablyFair: {
    serverHash: string;
    serverSeed?: string;
    clientSeed: string;
    nonce: number;
  };
}

export interface RecentWin {
  id: string;
  winner: string;
  avatarUrl: string;
  wonValue: number;
  betValue: number;
  side: CoinSide;
  itemDescription?: string;
  timestamp: number;
  provablyFairHash: string;
}

export interface ChatMessage {
  id: string;
  user: {
    username: string;
    avatarUrl: string;
    role?: 'user' | 'mod' | 'high_roller' | 'system';
  };
  text: string;
  timestamp: number;
  type: 'chat' | 'system_win' | 'rain_drop' | 'tip';
  meta?: {
    wonValue?: number;
    side?: CoinSide;
    rainAmount?: number;
    rainClaimedBy?: string[];
  };
}
