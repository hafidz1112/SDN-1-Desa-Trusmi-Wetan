import React from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight, FileText } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';
import { formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

interface BeritaPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function BeritaPage({ searchParams }: BeritaPageProps) {
  const resolvedParams = await searchParams;
  const parsedPage = parseInt(
    typeof resolvedParams.page === 'string' ? resolvedParams.page : '1',
    10
  );
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 9;
  const offset = (page - 1) * limit;

  const countRes = await query("SELECT COUNT(*) as total FROM news WHERE status = 'terbit'");
  const total = Number(countRes[0]?.total || 0);
  const totalPages = Math.ceil(total / limit) || 1;

  const dataSql = `
    SELECT n.*, m.file_path as foto_url
    FROM news n
    LEFT JOIN media m ON n.media_id = m.id
    WHERE n.status = 'terbit'
    ORDER BY n.tanggal DESC, n.id DESC
    LIMIT ? OFFSET ?
  `;
  const items = await query(dataSql, [limit, offset]);

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Berita &amp; Pengumuman
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Kabar Terbaru Sekolah
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Pengumuman resmi, agenda kegiatan, dan informasi penting bagi orang tua murid serta masyarakat.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
            <FileText className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p>Belum ada berita yang diterbitkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const rawIsi = (item.isi as string) || '';
              const snippet = rawIsi.length > 150 ? `${rawIsi.substring(0, 150).trim()}...` : rawIsi;

              return (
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
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <time className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-[#1d4ed8]" />
                        <span>{formatTanggalIndonesia(item.tanggal)}</span>
                      </time>
                      <h2 className="font-bold text-slate-900 text-base sm:text-lg leading-snug line-clamp-2">
                        {item.judul}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                        {snippet}
                      </p>
                    </div>

                    <Link
                      href={`/berita/${item.slug}`}
                      className="pt-3.5 border-t border-slate-100 inline-flex items-center justify-between text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
                    >
                      <span>Baca berita</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Halaman berita" className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/berita?page=${p}`}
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
