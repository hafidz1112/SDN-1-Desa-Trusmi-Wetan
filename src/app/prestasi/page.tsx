import React from 'react';
import Link from 'next/link';
import { Trophy, ArrowRight } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface PrestasiPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const LEVELS = ['Kecamatan', 'Kabupaten', 'Provinsi', 'Nasional'] as const;

export default async function PrestasiPage({ searchParams }: PrestasiPageProps) {
  const resolvedParams = await searchParams;
  const tingkat = typeof resolvedParams.tingkat === 'string' ? resolvedParams.tingkat : '';
  const parsedPage = parseInt(
    typeof resolvedParams.page === 'string' ? resolvedParams.page : '1',
    10
  );
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 12;
  const offset = (page - 1) * limit;

  let whereClause = "WHERE a.status = 'terbit'";
  const args: (string | number)[] = [];

  if (tingkat) {
    whereClause += ' AND a.tingkat = ?';
    args.push(tingkat);
  }

  const countRes = await query(`SELECT COUNT(*) as total FROM achievements a ${whereClause}`, args);
  const total = Number(countRes[0]?.total || 0);
  const totalPages = Math.ceil(total / limit) || 1;

  const dataSql = `
    SELECT a.*, m.file_path as foto_url
    FROM achievements a
    LEFT JOIN media m ON a.media_id = m.id
    ${whereClause}
    ORDER BY a.tahun DESC, a.id DESC
    LIMIT ? OFFSET ?
  `;
  const items = await query(dataSql, [...args, limit, offset]);

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
              Capaian Siswa
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
              Prestasi Siswa &amp; Sekolah
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Daftar kejuaraan akademik, olahraga, dan seni yang diraih siswa SDN 1 Trusmi Wetan.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 max-w-full">
            <Link
              href="/prestasi"
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                tingkat === ''
                  ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Semua
            </Link>
            {LEVELS.map((lvl) => (
              <Link
                key={lvl}
                href={`/prestasi?tingkat=${lvl}`}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  tingkat === lvl
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lvl}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
            <Trophy className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p>Belum ada data prestasi untuk tingkat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <ImageWithFallback
                    src={item.foto_url}
                    alt={item.nama_prestasi}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-lg text-xs font-bold">
                    {item.tingkat || 'Sekolah'}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-slate-400 block mb-1">
                      Tahun {item.tahun || '-'}
                    </span>
                    <h2 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                      {item.nama_prestasi}
                    </h2>
                    {item.peraih && (
                      <p className="text-xs sm:text-sm text-slate-500 mt-1.5 line-clamp-1">
                        Peraih: <span className="text-slate-700 font-medium">{item.peraih}</span>
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/prestasi/${item.id}`}
                    className="pt-3 border-t border-slate-100 inline-flex items-center justify-between text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
                  >
                    <span>Lihat rincian</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Halaman prestasi" className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/prestasi?page=${p}${tingkat ? `&tingkat=${tingkat}` : ''}`}
                className={`w-10 h-10 rounded-xl font-semibold text-sm flex items-center justify-center transition-colors ${
                  page === p
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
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
