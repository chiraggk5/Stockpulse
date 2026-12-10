import React, { useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export function AuthModal({ open, onClose }) {
  const { user, login } = useStore();
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('demo-password');

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(email, password);
      onClose();
    } catch {
      // handled by toast
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">Switch Account</h2>
          <button type="button" onClick={onClose} className="rounded-full px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100">Close</button>
        </div>

        <div className="mt-4 space-y-2">
          {DEMO_ACCOUNTS.map((acct) => (
            <button
              key={acct.email}
              type="button"
              onClick={async () => { await login(acct.email, acct.password); onClose(); }}
              className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                user.email === acct.email ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div>
                <p className="text-sm font-bold text-slate-900">{acct.name}</p>
                <p className="font-mono text-xs text-slate-500">{acct.email}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${acct.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                {acct.role}
              </span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3 border-t border-slate-100 pt-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="Password" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          <button type="submit" className="w-full rounded-full bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
