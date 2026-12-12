'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [multiplier, setMultiplier] = useState(1.0);
  const [state, setState] = useState<'waiting' | 'flying' | 'crashed'>('waiting');
  const [balance, setBalance] = useState(5000);
  const [countdown, setCountdown] = useState(5);
  const [hasBet, setHasBet] = useState(false);
  const [betAmount, setBetAmount] = useState(100);

  // Game Loop - inauliza server kila 100ms
  useEffect(() => {
    const t = setInterval(async () => {
      try {
        const res = await fetch('/api/game/round');
        const data = await res.json();
        setMultiplier(data.multiplier);
        setState(data.state);
        setCountdown(data.countdown);
      } catch (e) {
        // Kama server haipo bado, tumia demo loop
        if (state === 'waiting') {
          setCountdown((c) => {
            if (c <= 1) { setState('flying'); setMultiplier(1.0); return 5; }
            return c - 1;
          });
        }
      }
    }, 500);
    return () => clearInterval(t);
  }, [state]);

  // Multiplier inaongezeka wakati flying
  useEffect(() => {
    if (state !== 'flying') return;
    const start = Date.now();
    const t = setInterval(() => {
      const m = Math.pow(Math.E, 0.00006 * (Date.now() - start) * 10);
      setMultiplier(m);
      if (m >= 3.42) {
        setState('crashed');
        clearInterval(t);
        setHasBet(false);
        setTimeout(() => setState('waiting'), 3000);
      }
    }, 50);
    return () => clearInterval(t);
  }, [state]);

  const placeBet = () => {
    if (balance < betAmount) { alert('Balance haitoshi'); return; }
    setBalance((b) => b - betAmount);
    setHasBet(true);
  };

  const cashout = () => {
    const payout = Math.floor(betAmount * multiplier);
    setBalance((b) => b + payout);
    setHasBet(false);
    alert(`Cashout! Umepata KES ${payout}`);
  };

  return (
    <div className="min-h-screen bg-dark text-white p-3 max-w-md mx-auto">
      <header className="flex justify-between items-center py-3">
        <h1 className="text-2xl font-black text-skyrush">SKY<span className="text-gold">RUSH</span></h1>
        <div className="bg-navy px-3 py-1 rounded-lg">KES {balance}</div>
      </header>

      <div className="bg-navy rounded-2xl p-4 border border-white/10 text-center">
        <p className="text-white/60 text-xs">SKYRUSH • {state === 'waiting' ? `Next flight in ${countdown}s` : state.toUpperCase()}</p>
        <p className={`text-6xl font-black my-3 ${state === 'crashed' ? 'text-red-500' : 'text-white'}`}>
          {multiplier.toFixed(2)}x
        </p>
        {state === 'crashed' && <p className="text-red-500 font-bold">CRASHED 💥</p>}
        {state === 'flying' && <p className="text-gold">✈️ Flying...</p>}
        {state === 'waiting' && <p className="text-white/50">✈️ Preparing...</p>}
      </div>

      <div className="bg-navy rounded-2xl p-4 mt-3 space-y-3">
        <input
          type="number"
          value={betAmount}
          onChange={(e) => setBetAmount(Number(e.target.value))}
          className="w-full bg-slate-800 p-3 rounded-xl text-white"
          placeholder="Bet Amount"
        />
        {state === 'flying' && hasBet ? (
          <button onClick={cashout} className="w-full bg-gold text-black font-bold p-4 rounded-xl">
            CASH OUT - KES {Math.floor(betAmount * multiplier)}
          </button>
        ) : (
          <button onClick={placeBet} className="w-full bg-skyrush text-white font-bold p-4 rounded-xl">
            PLACE BET
          </button>
        )}
        <div className="flex gap-2">
          {[50, 100, 500, 1000].map((v) => (
            <button key={v} onClick={() => setBetAmount(v)} className="flex-1 bg-slate-700 py-2 rounded-lg">{v}</button>
          ))}
        </div>
      </div>

      <div className="bg-navy p-3 rounded-xl mt-3">
        <p className="text-sm text-white/60">Round History</p>
        <div className="flex gap-2 mt-2 flex-wrap">
          {[2.14, 1.23, 8.45, 1.05, 3.42].map((v, i) => (
            <span key={i} className={`px-2 py-1 rounded text-sm ${v > 2 ? 'bg-green-600' : 'bg-red-600'}`}>{v}x</span>
          ))}
        </div>
      </div>
    </div>
  );
          }
