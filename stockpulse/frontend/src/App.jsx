import React, { useMemo, useState } from 'react';
import { useStore } from './context/StoreContext.jsx';
import { CATEGORIES } from './data/catalog.js';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import { QuickViewModal } from './components/QuickViewModal.jsx';
import { BagDrawer } from './components/BagDrawer.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { AdminDashboard } from './components/AdminDashboard.jsx';
import { OrdersView } from './components/OrdersView.jsx';
import { DemoDrawer } from './components/DemoDrawer.jsx';

export default function App() {
  const { products, reserve, toast } = useStore();
  const [page, setPage] = useState('shop');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [quickView, setQuickView] = useState(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter(
      (p) => (category === 'All' || p.category === category) && (!q || p.name.toLowerCase().includes(q))
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceCents - b.priceCents);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceCents - a.priceCents);
    else if (sort === 'stock-asc') list = [...list].sort((a, b) => a.availableStock - b.availableStock);
    return list;
  }, [products, category, search, sort]);

  async function handleReserve(product) {
    await reserve(product);
    setBagOpen(true);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        page={page}
        setPage={setPage}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onOpenDemo={() => setDemoOpen(true)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-lg">
          {toast.message}
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {page === 'admin' ? (
          <AdminDashboard />
        ) : page === 'orders' ? (
          <OrdersView onBack={() => setPage('shop')} />
        ) : (
          <>
            <Hero
              featured={products[0]}
              onShopClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
              onQuickReserve={handleReserve}
            />
            <section id="catalog" className="mt-12">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold ${category === c ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm" />
                  <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm">
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="stock-asc">Lowest Stock</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onReserve={handleReserve} onQuickView={setQuickView} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} onReserve={handleReserve} />
      <BagDrawer open={bagOpen} onClose={() => setBagOpen(false)} onCheckoutComplete={() => setPage('orders')} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <DemoDrawer open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
