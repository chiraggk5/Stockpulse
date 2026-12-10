import React from 'react';
import { formatPrice } from '../data/catalog.js';

export function QuickViewModal({ product, onClose, onReserve }) {
  if (!product) return null;
  const soldOut = product.availableStock <= 0;

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="bg-slate-100">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-start justify-between">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{product.category}</span>
                <button type="button" onClick={onClose} className="rounded-full px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100">Close</button>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">{product.name}</h3>
              <p className="mt-1 text-lg font-bold text-indigo-600">{formatPrice(product.priceCents)}</p>
              <p className="mt-3 text-sm text-slate-600">{product.description}</p>
            </div>
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
              <div className="flex justify-between text-xs text-slate-500">
                <span>{soldOut ? 'Sold out' : `${product.availableStock} / ${product.totalStock} available`}</span>
                <span className="font-mono">{product.sku}</span>
              </div>
              <button
                type="button"
                disabled={soldOut}
                onClick={() => { onReserve(product); onClose(); }}
                className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-600 disabled:bg-slate-200 disabled:text-slate-400"
              >
                {soldOut ? 'Sold Out' : 'Reserve for 10 Minutes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
