import { CoinSide } from '../types';

export async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function generateRandomSeed(length = 32): string {
  const chars = '0123456789abcdef';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export async function createProvablyFairGame(nonce = 1) {
  const serverSeed = generateRandomSeed(32);
  const clientSeed = generateRandomSeed(16);
  const serverHash = await sha256(serverSeed);

  return {
    serverSeed,
    serverHash,
    clientSeed,
    nonce,
  };
}

export async function determineOutcome(
  serverSeed: string,
  clientSeed: string,
  nonce: number
): Promise<{ side: CoinSide; hash: string }> {
  const combined = `${serverSeed}:${clientSeed}:${nonce}`;
  const hash = await sha256(combined);
  // Parse first 8 chars of hex string
  const num = parseInt(hash.substring(0, 8), 16);
  const side: CoinSide = num % 2 === 0 ? 'HEADS' : 'TAILS';
  return { side, hash };
}
