import React, { useEffect, useRef, useState } from 'react';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export function LoginModal() {
  const { setToken } = useFinanceStore();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('demo@opsfin.id');
  const [password, setPassword] = useState('opsfin123');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const googleBtnRef = useRef(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !window.google?.accounts?.id || !googleBtnRef.current) return;
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: async (response) => {
        setError('');
        setLoading(true);
        try {
          const res = await financeApi.googleLogin(response.credential);
          setToken(res.token);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
    });
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      theme: 'filled_black',
      size: 'large',
      width: '100%',
      text: 'continue_with',
    });
  }, [setToken]);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await financeApi.login({ email, password })
          : await financeApi.register({ email, password, full_name: fullName });
      setToken(res.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
        <div>
          <h1 className="text-xl font-bold text-emerald-400">OpsFin v10</h1>
          <p className="text-xs text-slate-400">Golang Gin + PostgreSQL • Demo: demo@opsfin.id / opsfin123</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'register' && (
            <input
              type="text"
              required
              placeholder="Nama Lengkap"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm"
            />
          )}
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm"
          />
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            disabled={loading}
            className="w-full rounded-xl bg-emerald-500 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
          >
            {loading ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar Akun'}
          </button>
        </form>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-slate-800" />
          <span className="mx-3 text-[11px] text-slate-500">atau</span>
          <div className="flex-grow border-t border-slate-800" />
        </div>

        {GOOGLE_CLIENT_ID ? (
          <div ref={googleBtnRef} className="flex justify-center" />
        ) : (
          <p className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-center text-[11px] text-slate-400">
            Isi <code>VITE_GOOGLE_CLIENT_ID</code> &amp; <code>GOOGLE_CLIENT_ID</code> untuk mengaktifkan tombol Masuk/Daftar dengan Google.
          </p>
        )}

        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="w-full text-center text-xs text-slate-400 hover:text-slate-200"
        >
          {mode === 'login' ? 'Belum punya akun? Daftar sekarang' : 'Sudah punya akun? Masuk'}
        </button>
      </div>
    </div>
  );
}
