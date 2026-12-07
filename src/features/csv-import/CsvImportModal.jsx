import React, { useState } from 'react';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';

export function CsvImportPanel() {
  const invalidate = useInvalidateFinance();
  const [csvText, setCsvText] = useState('tanggal,keterangan,tipe,nominal\n2026-12-04,Kopi Susu,DB,25000');
  const [status, setStatus] = useState('');

  const handleImport = async () => {
    setStatus('');
    try {
      const items = await financeApi.importCsv({ csv_text: csvText, account: 'bank' });
      setStatus(`Berhasil mengimpor ${items.length} mutasi bank.`);
      invalidate();
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
      <h3 className="text-sm font-semibold text-slate-200">Import Mutasi Rekening (CSV)</h3>
      <textarea
        rows={3}
        value={csvText}
        onChange={(e) => setCsvText(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs font-mono"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">Format: tanggal,keterangan,DB/CR,nominal</span>
        <button
          onClick={handleImport}
          className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          Impor CSV
        </button>
      </div>
      {status && <p className="text-xs text-emerald-400">{status}</p>}
    </div>
  );
}
