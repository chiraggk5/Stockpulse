import React, { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/catalog.js';

export function AdminDashboard() {
  const { products, refreshCatalog, notify } = useStore();
  const [overview, setOverview] = useState({ reservations: [], orders: [] });

  async function loadOverview() {
    try {
      const { data } = await api.adminOverview();
      setOverview(data);
    } catch (err) {
      notify(err.message, 'rose');
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  async function handleRestock(productId) {
    await api.adminRestock(productId, 10);
    await refreshCatalog();
    notify('Added +10 stock', 'emerald');
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Admin Inventory Console</h1>
          <p className="text-sm text-slate-500">Live stock management, active buyer holds, and orders.</p>
        </div>
        <button type="button" onClick={async () => { await api.adminSweepTtl(); await refreshCatalog(); await loadOverview(); notify('Expired holds reclaimed', 'amber'); }} className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600">
          Run TTL Reclaim Sweep
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 font-mono text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">SKU</th><th className="px-4 py-3">Product</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{p.sku}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{p.name}</td>
                <td className="px-4 py-3">{formatPrice(p.priceCents)}</td>
                <td className="px-4 py-3 font-mono">{p.availableStock} / {p.totalStock}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" onClick={() => handleRestock(p.id)} className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-100">
                    +10 Stock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-slate-900">Recent Reservations ({overview.reservations.length})</h2>
          <div className="mt-3 max-h-64 space-y-2 overflow-y-auto text-xs">
            {overview.reservations.map((r) => (
              <div key={r.id} className="flex justify-between rounded-xl bg-slate-50 px-3 py-2">
                <span><b>{r.product_name}</b> · {r.user_id}</span>
                <span className="font-mono font-semibold">{r.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-slate-900">Recent Orders ({overview.orders.length})</h2>
          <div className="mt-3 max-h-64 space-y-2 overflow-y-auto text-xs">
            {overview.orders.map((o) => (
              <div key={o.id} className="flex justify-between rounded-xl bg-slate-50 px-3 py-2">
                <span><b>{o.product_name}</b> · {o.user_id}</span>
                <span className="font-mono font-semibold text-emerald-700">{formatPrice(o.total_cents)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
