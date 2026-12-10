import React from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/catalog.js';

export function OrdersView({ onBack }) {
  const { user, userOrders } = useStore();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{user.name}&rsquo;s Orders</h1>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>
        <button type="button" onClick={onBack} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          Continue Shopping
        </button>
      </div>
      {userOrders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No orders yet for this account.
        </div>
      ) : (
        userOrders.map((o) => (
          <div key={o.id} className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="font-mono text-sm font-bold">{o.id}</span>
              <span className="font-bold text-emerald-700">{formatPrice(o.totalCents)}</span>
            </div>
            <div className="mt-3 space-y-2">
              {o.items.map((i) => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span>{i.productName}</span>
                  <span>{formatPrice(i.priceCents)}</span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
