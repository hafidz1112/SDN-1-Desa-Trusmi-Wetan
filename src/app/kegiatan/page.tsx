import React from 'react';
import Link from 'next/link';
import { CalendarDays, ArrowRight, CheckSquare, Calendar } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';
import { formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

interface KegiatanPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function KegiatanPage({ searchParams }: KegiatanPageProps) {
  const resolvedParams = await searchParams;
  const rutin = typeof resolvedParams.rutin === 'string' ? resolvedParams.rutin : '';
  const parsedPage = parseInt(
    typeof resolvedParams.page === 'string' ? resolvedParams.page : '1',
    10
  );
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 9;
  const offset = (page - 1) * limit;

  let whereClause = "WHERE a.status = 'terbit'";
  if (rutin === '1') {
    whereClause += ' AND a.is_rutin = 1';
  } else if (rutin === '0') {
    whereClause += ' AND a.is_rutin = 0';
  }

  const countRes = await query(`SELECT COUNT(*) as total FROM activities a ${whereClause}`);
  const total = Number(countRes[0]?.total || 0);
  const totalPages = Math.ceil(total / limit) || 1;

  const dataSql = `
    SELECT a.*, m.file_path as foto_url
    FROM activities a
    LEFT JOIN media m ON a.media_id = m.id
    ${whereClause}
    ORDER BY a.tanggal DESC, a.id DESC
    LIMIT ? OFFSET ?
  `;
  const items = await query(dataSql, [limit, offset]);

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
              Agenda &amp; Pembiasaan
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
              Kegiatan Sekolah
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Kegiatan rutin pembiasaan siswa serta agenda acara khusus di lingkungan sekolah.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 max-w-full">
            {[
              { value: '', label: 'Semua', href: '/kegiatan' },
              { value: '1', label: 'Kegiatan Rutin', href: '/kegiatan?rutin=1' },
              { value: '0', label: 'Kegiatan Khusus', href: '/kegiatan?rutin=0' },
            ].map((tab) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  rutin === tab.value
                    ? 'bg-[#1d4ed8] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
            <CalendarDays className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p>Belum ada kegiatan pada kategori ini.</p>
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
                    alt={item.judul}
                    fill
                    className="object-cover"
                  />
                  {item.is_rutin === 1 && (
                    <span className="absolute top-3 left-3 bg-[#0f3b7a] text-white px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
                      <CheckSquare className="w-3.5 h-3.5 text-amber-300" />
                      <span>Rutin</span>
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {item.tanggal && (
                      <time className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-[#1d4ed8]" />
                        <span>{formatTanggalIndonesia(item.tanggal)}</span>
                      </time>
                    )}
                    <h2 className="font-bold text-slate-900 text-base sm:text-lg leading-snug line-clamp-2">
                      {item.judul}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {item.deskripsi || 'Dokumentasi kegiatan SDN 1 Trusmi Wetan.'}
                    </p>
                  </div>

                  <Link
                    href={`/kegiatan/${item.slug}`}
                    className="pt-3.5 border-t border-slate-100 inline-flex items-center justify-between text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
                  >
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Halaman kegiatan" className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/kegiatan?page=${p}${rutin ? `&rutin=${rutin}` : ''}`}
                className={`w-10 h-10 rounded-xl font-semibold text-sm flex items-center justify-center transition-colors ${
                  page === p
                    ? 'bg-[#1d4ed8] text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
