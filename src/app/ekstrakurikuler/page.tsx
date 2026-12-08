import React from 'react';
import { Sparkles, Calendar, UserCheck } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getExtracurricularsData() {
  return await query(`
    SELECT e.*, m.file_path as foto_url
    FROM extracurriculars e
    LEFT JOIN media m ON e.media_id = m.id
    WHERE e.status = 'terbit'
    ORDER BY e.urutan ASC, e.id ASC
  `);
}

export default async function EkstrakurikulerPage() {
  const items = await getExtracurricularsData();

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Bakat &amp; Minat
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Kegiatan Ekstrakurikuler
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Daftar kegiatan ekstrakurikuler pilihan beserta jadwal latihan dan pembina di sekolah.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
            <Sparkles className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p>Data ekstrakurikuler belum tersedia.</p>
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
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
                      {item.nama}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.deskripsi || 'Kegiatan pengembangan bakat dan minat peserta didik.'}
                    </p>
                  </div>

                  {(item.pembina || item.jadwal) && (
                    <div className="pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-600">
                      {item.pembina && (
                        <div className="flex items-start gap-2">
                          <UserCheck className="w-4 h-4 text-[#1d4ed8] shrink-0 mt-0.5" />
                          <span>
                            Pembina: <strong className="text-slate-900">{item.pembina}</strong>
                          </span>
                        </div>
                      )}
                      {item.jadwal && (
                        <div className="flex items-start gap-2">
                          <Calendar className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>
                            Jadwal: <strong className="text-slate-900">{item.jadwal}</strong>
                          </span>
                        </div>
                      )}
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
