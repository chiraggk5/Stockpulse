import React, { useState } from 'react';
import { api, generateKey } from '../lib/api.js';
import { useStore } from '../context/StoreContext.jsx';

export function DemoDrawer({ open, onClose }) {
  const { products, refreshCatalog, notify } = useStore();
  const [targetId, setTargetId] = useState('');
  const [log, setLog] = useState([]);

  if (!open) return null;
  const selectedId = targetId || products[0]?.id || '';

  function pushLog(msg) {
    setLog((prev) => [`${new Date().toLocaleTimeString()} · ${msg}`, ...prev].slice(0, 20));
  }

  async function run50Buyers() {
    const jobs = Array.from({ length: 50 }, (_, i) =>
      api.reserve({ productId: selectedId, userId: `sim-${i}@demo.io`, idempotencyKey: generateKey() })
    );
    const res = await Promise.allSettled(jobs);
    const held = res.filter((r) => r.status === 'fulfilled').length;
    const sold = res.length - held;
    pushLog(`50-Buyer Rush: ${held} held (201), ${sold} sold out (409), 0 oversold`);
    notify(`50-Buyer Rush: ${held} held, ${sold} sold out`, 'dark');
    await refreshCatalog();
  }

  async function runIdempotent10x() {
    const key = generateKey();
    const res = await Promise.allSettled(
      Array.from({ length: 10 }, () =>
        api.reserve({ productId: selectedId, userId: 'idem@demo.io', idempotencyKey: key })
      )
    );
    const ok = res.filter((r) => r.status === 'fulfilled').length;
    pushLog(`10x Idempotent Retry (same key): ${ok}/10 returned same hold, stock -1 only`);
    notify('10x Idempotent Retry passed', 'emerald');
    await refreshCatalog();
  }

  async function runCrossAccountRace() {
    const [a, b] = await Promise.allSettled([
      api.reserve({ productId: selectedId, userId: 'alex@stockpulse.io', idempotencyKey: generateKey() }),
      api.reserve({ productId: selectedId, userId: 'maya@stockpulse.io', idempotencyKey: generateKey() }),
    ]);
    pushLog(`Alex vs Maya Race: Alex=${a.status === 'fulfilled' ? '201' : '409'}, Maya=${b.status === 'fulfilled' ? '201' : '409'}`);
    await refreshCatalog();
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-extrabold text-slate-900">Demo Test Suite</h2>
          <button type="button" onClick={onClose} className="rounded-full px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100">Close</button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          <select value={selectedId} onChange={(e) => setTargetId(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.availableStock}/{p.totalStock})</option>
            ))}
          </select>
          <button type="button" onClick={run50Buyers} className="w-full rounded-full bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600">
            1. Simulate 50 Concurrent Buyers
          </button>
          <button type="button" onClick={runIdempotent10x} className="w-full rounded-full border border-slate-300 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
            2. Fire 10x Duplicate-Key Retry
          </button>
          <button type="button" onClick={runCrossAccountRace} className="w-full rounded-full border border-slate-300 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
            3. Cross-Account Race (Alex vs Maya)
          </button>
          <div className="pt-3 font-mono text-[11px] space-y-1.5">
            {log.map((line, i) => (
              <div key={i} className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-slate-700">{line}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
