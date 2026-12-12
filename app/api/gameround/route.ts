import { NextResponse } from 'next/server';
import { generateCrashPoint } from '@/lib/game-engine';

export async function GET() {
  const now = Date.now();
  const roundLength = 15000; // 15s per round
  const roundId = Math.floor(now / roundLength);
  const phase = now % roundLength;

  const serverSeed = process.env.GAME_SERVER_SEED || 'skyrush-secret-12345';
  const crashPoint = generateCrashPoint(serverSeed, 'round', roundId);

  let state = 'waiting';
  let multiplier = 1.0;
  let countdown = Math.ceil((5000 - phase) / 1000);

  if (phase > 5000) {
    state = 'flying';
    multiplier = Math.pow(Math.E, 0.00006 * (phase - 5000) * 10);
    countdown = 0;
  }

  if (multiplier >= crashPoint) {
    state = 'crashed';
    multiplier = crashPoint;
  }

  return NextResponse.json({
    roundId,
    state,
    multiplier,
    countdown: countdown > 0 ? countdown : 0,
    crashPoint: state === 'crashed' ? crashPoint : null
  });
}
