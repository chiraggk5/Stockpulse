import React from 'react';
import { formatPrice } from '../data/catalog.js';

export function ProductCard({ product, onReserve, onQuickView }) {
  const pct = product.totalStock > 0 ? Math.round((product.availableStock / product.totalStock) * 100) : 0;
  const soldOut = product.availableStock <= 0;
  const low = !soldOut && product.availableStock <= Math.max(5, Math.floor(product.totalStock * 0.25));

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <button type="button" onClick={() => onQuickView(product)} className="relative block overflow-hidden bg-slate-100 text-left">
        <img src={product.image} alt={product.name} className={`aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03] ${soldOut ? 'opacity-60 grayscale' : ''}`} />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 backdrop-blur">
          {product.category}
        </span>
      </button>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button type="button" onClick={() => onQuickView(product)} className="text-left text-base font-bold text-slate-900 hover:text-indigo-600">
              {product.name}
            </button>
            <span className="shrink-0 text-base font-extrabold text-slate-900">{formatPrice(product.priceCents)}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{product.description}</p>
        </div>

        <div className="mt-5 space-y-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
              <span className={soldOut ? 'text-rose-600' : low ? 'text-amber-600' : 'text-emerald-700'}>
                {soldOut ? 'Sold Out' : low ? `Only ${product.availableStock} left` : `${product.availableStock} in stock`}
              </span>
              <span className="font-mono text-[11px] text-slate-400">{pct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full transition-all ${soldOut ? 'bg-slate-300' : low ? 'bg-amber-500' : 'bg-indigo-600'}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => onReserve(product)}
            className="w-full rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
          >
            {soldOut ? 'Sold Out' : 'Reserve'}
          </button>
        </div>
      </div>
    </article>
  );
}
