import crypto from 'crypto';

// Hii inatengeneza crash point kwa kutumia server seed - Provably Fair
export function generateCrashPoint(serverSeed: string, clientSeed: string, round: number): number {
  const hmac = crypto.createHmac('sha256', serverSeed)
    .update(`${clientSeed}:${round}`)
    .digest('hex');

  const value = parseInt(hmac.slice(0, 13), 16) / Math.pow(2, 52);

  // House edge 4%
  const crash = Math.floor(100 / (1 - value * 0.96)) / 100;
  return Math.max(1.0, Math.min(crash, 100));
}

export function hashSeed(seed: string) {
  return crypto.createHash('sha256').update(seed).digest('hex');
}

// Multiplier inavyopanda kwa wakati
export function multiplierAt(elapsedMs: number) {
  return Math.pow(Math.E, 0.00006 * elapsedMs);
    }
