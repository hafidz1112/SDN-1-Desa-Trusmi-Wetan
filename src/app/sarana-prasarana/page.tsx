import React from 'react';
import { School, CheckCircle2 } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getFacilitiesData() {
  return await query(`
    SELECT f.*, m.file_path as foto_url
    FROM facilities f
    LEFT JOIN media m ON f.media_id = m.id
    WHERE f.status = 'terbit'
    ORDER BY f.id ASC
  `);
}

export default async function SaranaPrasaranaPage() {
  const items = await getFacilitiesData();

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Fasilitas Sekolah
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Sarana &amp; Prasarana
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Ruang belajar, perpustakaan, laboratorium, lapangan, dan fasilitas penunjang kegiatan sekolah.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
            <School className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p>Data sarana dan prasarana belum tersedia.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <ImageWithFallback
                    src={item.foto_url}
                    alt={item.nama}
                    fill
                    className="object-cover"
                  />
                  {item.jumlah ? (
                    <span className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-lg text-xs font-bold text-[#0f3b7a] shadow-xs">
                      {item.jumlah} Unit / Ruang
                    </span>
                  ) : null}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
                      {item.nama}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.deskripsi || 'Fasilitas penunjang kegiatan belajar di sekolah.'}
                    </p>
                  </div>

                  {item.kondisi && (
                    <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-500">Kondisi</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{item.kondisi}</span>
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
