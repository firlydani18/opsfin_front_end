import React from 'react';

export function GuidePanel() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-xs text-slate-300">
      <h3 className="text-sm font-semibold text-emerald-400">Panduan Singkat OpsFin v10</h3>
      <ul className="list-disc pl-4 space-y-1">
        <li>Gunakan tab <strong>Dompet</strong> untuk melihat Total Uang Likuid, Health Score, dan Burn Rate Harian.</li>
        <li>Gunakan <strong>Tutup Bulan</strong> di tab Anggaran untuk menyapu sisa anggaran positif ke Dana Darurat.</li>
        <li>Aktifkan <strong>PIN 4-Digit</strong> di Pengaturan untuk melindungi tampilan saldo dan enkripsi lokal AES-GCM.</li>
        <li>Kirim pesan ke Webhook Telegram (misal: <code>kopi 25rb</code>) untuk mencatat pengeluaran otomatis.</li>
      </ul>
    </div>
  );
}
