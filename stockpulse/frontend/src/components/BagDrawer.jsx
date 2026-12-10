import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/catalog.js';

export function BagDrawer({ open, onClose, onCheckoutComplete }) {
  const { user, userHolds, clockOffsetMs, release, checkoutBag } = useStore();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!open) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [open]);

  if (!open) return null;
  const now = Date.now() + clockOffsetMs + tick * 0;
  const total = userHolds.reduce((s, h) => s + h.priceCents * h.quantity, 0);

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{user.name}&rsquo;s Bag</h2>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100">Close</button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          {userHolds.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-500">Your bag is empty.</p>
          ) : (
            userHolds.map((h) => {
              const rem = Math.max(0, Math.floor((new Date(h.expiresAt).getTime() - now) / 1000));
              const mm = String(Math.floor(rem / 60)).padStart(2, '0');
              const ss = String(rem % 60).padStart(2, '0');
              return (
                <div key={h.id} className="flex gap-3 rounded-2xl border border-slate-200 p-3.5">
                  <img src={h.image} alt={h.productName} className="h-16 w-20 rounded-xl bg-slate-100 object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">{h.productName}</p>
                      <span className="text-sm font-bold">{formatPrice(h.priceCents)}</span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-indigo-600">Hold expires in {mm}:{ss}</p>
                    <button type="button" onClick={() => release(h.id)} className="mt-2 text-xs font-medium text-slate-400 hover:text-rose-600">
                      Release
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
          <div className="flex justify-between text-base font-extrabold text-slate-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            type="button"
            disabled={userHolds.length === 0}
            onClick={async () => {
              const order = await checkoutBag();
              if (order) { onClose(); onCheckoutComplete(); }
            }}
            className="mt-4 w-full rounded-full bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400"
          >
            Complete Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
