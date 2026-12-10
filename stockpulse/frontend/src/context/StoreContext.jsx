import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, generateKey } from '../lib/api.js';
import { createSaleSocket } from '../lib/socket.js';
import { DEMO_ACCOUNTS } from '../data/catalog.js';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(DEMO_ACCOUNTS[0]);
  const [sale, setSale] = useState(null);
  const [products, setProducts] = useState([]);
  const [holdsByUser, setHoldsByUser] = useState({});
  const [ordersByUser, setOrdersByUser] = useState({});
  const [clockOffsetMs, setClockOffsetMs] = useState(0);
  const [toast, setToast] = useState(null);

  function notify(message, tone = 'dark') {
    setToast({ id: Date.now(), message, tone });
    setTimeout(() => setToast((curr) => (curr?.message === message ? null : curr)), 3200);
  }

  function syncClock(serverTime) {
    if (serverTime) setClockOffsetMs(new Date(serverTime).getTime() - Date.now());
  }

  async function refreshCatalog() {
    const { data: salesData } = await api.listSales();
    syncClock(salesData.serverTime);
    if (!salesData.sales.length) return;
    const first = salesData.sales[0];
    const { data: prodData } = await api.listProducts(first.id);
    syncClock(prodData.serverTime);
    setSale(prodData.sale);
    setProducts(prodData.products);
  }

  useEffect(() => {
    refreshCatalog().catch((err) => notify(err.message, 'rose'));
  }, []);

  useEffect(() => {
    if (!sale?.id) return;
    const socket = createSaleSocket();
    socket.on('connect', () => socket.emit('sale:join', sale.id));
    socket.on('stock:updated', ({ productId, availableStock, totalStock, serverTime }) => {
      syncClock(serverTime);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, availableStock, totalStock } : p))
      );
    });
    socket.on('stock:restocked', ({ updates, serverTime }) => {
      syncClock(serverTime);
      const count = updates.reduce((a, u) => a + (u.restoredUnits || 0), 0);
      if (count > 0) notify(`${count} unit(s) returned to live stock.`, 'dark');
    });
    return () => {
      socket.emit('sale:leave', sale.id);
      socket.disconnect();
    };
  }, [sale?.id]);

  async function login(email, password) {
    try {
      const { data } = await api.login(email, password);
      const acct = DEMO_ACCOUNTS.find((a) => a.email === data.user.email) || {
        ...data.user,
        initials: data.user.name.slice(0, 2).toUpperCase(),
      };
      setUser(acct);
      notify(`Signed in as ${acct.name}`, 'emerald');
      return acct;
    } catch (err) {
      notify(err.message, 'rose');
      throw err;
    }
  }

  async function reserve(product, customKey) {
    const { data } = await api.reserve({
      productId: product.id,
      userId: user.email,
      quantity: 1,
      idempotencyKey: customKey || generateKey(),
    });
    syncClock(data.serverTime);
    setHoldsByUser((prev) => {
      const list = prev[user.email] || [];
      if (list.some((h) => h.id === data.reservation.id)) return prev;
      return { ...prev, [user.email]: [{ ...data.reservation, image: product.image }, ...list] };
    });
    notify(`Reserved ${product.name}`, 'emerald');
    return data;
  }

  async function release(reservationId) {
    await api.cancel(reservationId);
    setHoldsByUser((prev) => ({
      ...prev,
      [user.email]: (prev[user.email] || []).filter((h) => h.id !== reservationId),
    }));
    notify('Item released back to stock', 'amber');
  }

  async function checkoutBag() {
    const active = holdsByUser[user.email] || [];
    if (!active.length) return null;
    const confirmed = [];
    for (const h of active) {
      const { data } = await api.confirm(h.id);
      confirmed.push({ ...h, orderId: data.order?.id });
    }
    setHoldsByUser((prev) => ({ ...prev, [user.email]: [] }));
    const orderRecord = {
      id: confirmed[0]?.orderId?.slice(0, 8).toUpperCase() || 'ORDER',
      createdAt: new Date().toISOString(),
      items: confirmed,
      totalCents: confirmed.reduce((s, i) => s + i.priceCents * i.quantity, 0),
    };
    setOrdersByUser((prev) => ({
      ...prev,
      [user.email]: [orderRecord, ...(prev[user.email] || [])],
    }));
    notify(`Order ${orderRecord.id} confirmed!`, 'emerald');
    return orderRecord;
  }

  return (
    <StoreContext.Provider
      value={{
        user,
        setUser,
        login,
        sale,
        products,
        refreshCatalog,
        userHolds: holdsByUser[user.email] || [],
        userOrders: ordersByUser[user.email] || [],
        clockOffsetMs,
        reserve,
        release,
        checkoutBag,
        toast,
        notify,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
