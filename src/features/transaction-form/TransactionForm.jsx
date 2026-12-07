import React, { useState } from 'react';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useBuckets, useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';
import { compressReceiptImage } from '@/shared/lib/imageCompressor';

const CATEGORIES = [
  'Makan Kantor & Kos',
  'Kopi & Jajan',
  'Kos & Listrik',
  'Motor & Bensin',
  'Internet & Kuota',
  'Kebutuhan Harian',
  'Keluarga / Mudik',
  'Gaji Bulanan',
  'Pemasukan Lain',
];

export function TransactionForm() {
  const invalidate = useInvalidateFinance();
  const { data: buckets = [] } = useBuckets();
  const [txType, setTxType] = useState('expense');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('bank');
  const [targetAccount, setTargetAccount] = useState('cash');
  const [bucketId, setBucketId] = useState('');
  const [note, setNote] = useState('');
  const [receiptUrl, setReceiptUrl] = useState('');
  const [msg, setMsg] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressReceiptImage(file);
    setReceiptUrl(dataUrl);
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await financeApi.createTransaction({
        tx_type: txType,
        category: txType === 'transfer' ? 'Transfer Akun' : category,
        amount: Number(amount),
        account,
        target_account: txType === 'transfer' ? targetAccount : '',
        bucket_id: txType === 'save' && bucketId ? Number(bucketId) : null,
        note,
        receipt_url: receiptUrl,
      });
      setAmount('');
      setNote('');
      setReceiptUrl('');
      setMsg('Transaksi tersimpan ke PostgreSQL.');
      invalidate();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
      <h3 className="text-sm font-semibold text-slate-200">Catat Transaksi Baru</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          ['expense', 'Pengeluaran'],
          ['income', 'Pemasukan'],
          ['save', 'Nabung'],
          ['transfer', 'Transfer'],
        ].map(([val, label]) => (
          <button
            type="button"
            key={val}
            onClick={() => setTxType(val)}
            className={`rounded-xl py-2 text-xs font-semibold ${
              txType === val ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="number"
          required
          min="1"
          placeholder="Nominal (Rp)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        />
        {txType !== 'transfer' && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
        <select
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        >
          <option value="bank">Rekening Bank</option>
          <option value="cash">Dompet Tunai</option>
        </select>

        {txType === 'transfer' && (
          <select
            value={targetAccount}
            onChange={(e) => setTargetAccount(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          >
            <option value="cash">Ke Tunai</option>
            <option value="bank">Ke Rekening</option>
          </select>
        )}

        {txType === 'save' && (
          <select
            required
            value={bucketId}
            onChange={(e) => setBucketId(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          >
            <option value="">Pilih Kantong Tabungan</option>
            {buckets.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        )}
      </div>

      <input
        type="text"
        placeholder="Catatan (misal: Makan siang / Kopi)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
      />

      <div className="flex flex-col sm:flex-row gap-2 items-center justify-between">
        <label className="text-xs text-slate-400 cursor-pointer">
          Lampiran Struk (Kompres Otomatis):
          <input type="file" accept="image/*" onChange={handleFile} className="ml-2 text-xs" />
        </label>
        <button className="w-full sm:w-auto rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
          Simpan
        </button>
      </div>
      {msg && <p className="text-xs text-emerald-400">{msg}</p>}
    </form>
  );
}
