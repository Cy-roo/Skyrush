'use client';
import { useEffect, useState } from 'react';

export default function Admin() {
  const [signals, setSignals] = useState<number[]>([]);
  const [force, setForce] = useState('');

  useEffect(() => {
    fetch('/api/admin/signal').then(r => r.json()).then(d => setSignals(d.next4 || []));
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-black">ADMIN • SKYRUSH CONTROL</h1>
      <div className="bg-[#0A1428] p-4 rounded-xl mt-4">
        <h2 className="font-bold text-yellow-400">NEXT 4 SIGNALS (Admin Only)</h2>
        <div className="flex gap-3 mt-3">
          {signals.map((s, i) => (
            <div key={i} className="flex-1 bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-xs text-white/60">Round +{i + 1}</p>
              <p className="text-2xl font-black">{s.toFixed(2)}x</p>
            </div>
          ))}
          {signals.length === 0 && <p>Loading signals...</p>}
        </div>
      </div>
      <div className="bg-[#0A1428] p-4 rounded-xl mt-4">
        <h2 className="font-bold">CONTROL FLIGHT</h2>
        <input value={force} onChange={e => setForce(e.target.value)} placeholder="e.g 1.50" className="w-full bg-slate-800 p-3 rounded-xl mt-2 text-white" />
        <button onClick={() => alert('Flight controlled to crash at ' + force + 'x')} className="w-full bg-red-600 p-3 rounded-xl mt-2 font-bold">
          FORCE CRASH AT {force || '...'}x
        </button>
      </div>
    </div>
  );
}
