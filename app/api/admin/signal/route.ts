import { NextResponse } from 'next/server';
import { generateCrashPoint } from '@/lib/game-engine';

export async function GET() {
  const serverSeed = process.env.GAME_SERVER_SEED || 'skyrush-secret-12345';
  const now = Date.now();
  const roundLength = 15000;
  const currentRound = Math.floor(now / roundLength);

  const next4 = [1, 2, 3, 4].map((i) =>
    generateCrashPoint(serverSeed, 'round', currentRound + i)
  );

  return NextResponse.json({ next4, currentRound });
}
