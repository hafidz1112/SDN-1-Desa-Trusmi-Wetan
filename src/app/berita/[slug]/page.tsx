import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, ArrowLeft } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query, queryOne } from '@/lib/db';
import { formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

interface DetailBeritaProps {
  params: Promise<{ slug: string }>;
}

async function getDetailBerita(slug: string) {
  return await queryOne(
    `
      SELECT n.*, m.file_path as foto_url
      FROM news n
      LEFT JOIN media m ON n.media_id = m.id
      WHERE n.slug = ? AND n.status = 'terbit'
      LIMIT 1
    `,
    [slug]
  );
}

async function getRecentNews(currentSlug: string) {
  return await query(
    `
      SELECT n.judul, n.slug, n.tanggal, m.file_path as foto_url
      FROM news n
      LEFT JOIN media m ON n.media_id = m.id
      WHERE n.slug != ? AND n.status = 'terbit'
      ORDER BY n.tanggal DESC, n.id DESC
      LIMIT 3
    `,
    [currentSlug]
  );
}

export default async function DetailBeritaPage({ params }: DetailBeritaProps) {
  const { slug } = await params;
  const item = await getDetailBerita(slug);

  if (!item) {
    notFound();
  }

  const recentItems = await getRecentNews(slug);

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="space-y-4">
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Berita &amp; Pengumuman</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {item.tanggal && (
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                <Calendar className="w-4 h-4 text-[#1d4ed8]" />
                <span>{formatTanggalIndonesia(item.tanggal)}</span>
              </span>
            )}
            <span className="text-xs font-semibold text-[#1d4ed8] bg-blue-50 px-2.5 py-0.5 rounded-lg">
              Berita Sekolah
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] leading-tight">
            {item.judul}
          </h1>
        </div>

        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <ImageWithFallback
            src={item.foto_url}
            alt={item.judul}
            fill
            className="object-cover"
            priority
          />
        </div>

        <article className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xs space-y-6">
          <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
            {item.isi}
          </div>

          <div className="pt-5 border-t border-slate-100 text-xs text-slate-500">
            Diterbitkan oleh SDN 1 Trusmi Wetan
          </div>
        </article>

        {recentItems.length > 0 && (
          <section className="pt-4 space-y-5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Berita Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {recentItems.map((rec: Record<string, string>) => (
                <Link
                  key={rec.slug}
                  href={`/berita/${rec.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 w-full overflow-hidden">
                    <ImageWithFallback
                      src={rec.foto_url}
                      alt={rec.judul}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-1.5">
                    <span className="text-xs font-medium text-slate-400">
                      {formatTanggalIndonesia(rec.tanggal)}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#1d4ed8] line-clamp-2 leading-snug transition-colors">
                      {rec.judul}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
