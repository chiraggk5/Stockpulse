import React from 'react';
import { useStore } from '../context/StoreContext.jsx';

export function Navbar({ page, setPage, onOpenAuth, onOpenBag, onOpenDemo }) {
  const { user, userHolds, userOrders } = useStore();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-6">
          <button type="button" onClick={() => setPage('shop')} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-extrabold text-white">SP</span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">StockPulse</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            <button type="button" onClick={() => setPage('shop')} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${page === 'shop' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:text-slate-900'}`}>
              Shop
            </button>
            <button type="button" onClick={() => setPage('orders')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium ${page === 'orders' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:text-slate-900'}`}>
              <span>Orders</span>
              {userOrders.length > 0 && <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">{userOrders.length}</span>}
            </button>
            {user.role === 'admin' && (
              <button type="button" onClick={() => setPage('admin')} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${page === 'admin' ? 'bg-indigo-50 text-indigo-700' : 'text-indigo-600 hover:bg-indigo-50'}`}>
                Admin
              </button>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={onOpenDemo} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
            Demo
          </button>
          <button type="button" onClick={onOpenAuth} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${user.role === 'admin' ? 'bg-indigo-600' : 'bg-slate-800'}`}>
              {user.initials}
            </span>
            <span className="hidden sm:inline">{user.name}</span>
          </button>
          <button type="button" onClick={onOpenBag} className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600">
            <span>Bag</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-500 px-1.5 font-mono text-[11px] font-bold">{userHolds.length}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
