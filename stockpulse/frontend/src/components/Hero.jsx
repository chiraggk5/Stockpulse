import React from 'react';
import { formatPrice } from '../data/catalog.js';

export function Hero({ featured, onShopClick, onQuickReserve }) {
  if (!featured) return null;
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            Midnight Hardware Drop · Live
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.08]">
            Precision desk gear, limited release.
          </h1>
          <p className="max-w-md text-sm text-slate-600 sm:text-base">
            Small-batch keyboards, studio audio, and desk essentials with live stock and 10-minute checkout holds.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onShopClick} className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600">
              Shop Collection
            </button>
            <button type="button" onClick={() => onQuickReserve(featured)} disabled={featured.availableStock <= 0} className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40">
              Reserve Featured · {formatPrice(featured.priceCents)}
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl bg-slate-100">
            <img src={featured.image} alt={featured.name} className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
