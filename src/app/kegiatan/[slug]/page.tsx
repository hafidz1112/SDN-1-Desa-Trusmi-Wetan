import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, ArrowLeft, CheckSquare } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { queryOne } from '@/lib/db';
import { formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

interface DetailKegiatanProps {
  params: Promise<{ slug: string }>;
}

async function getDetailKegiatan(slug: string) {
  return await queryOne(
    `
      SELECT a.*, m.file_path as foto_url
      FROM activities a
      LEFT JOIN media m ON a.media_id = m.id
      WHERE a.slug = ? AND a.status = 'terbit'
      LIMIT 1
    `,
    [slug]
  );
}

export default async function DetailKegiatanPage({ params }: DetailKegiatanProps) {
  const { slug } = await params;
  const item = await getDetailKegiatan(slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="space-y-4">
          <Link
            href="/kegiatan"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Kegiatan</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {item.tanggal && (
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                <Calendar className="w-4 h-4 text-[#1d4ed8]" />
                <span>{formatTanggalIndonesia(item.tanggal)}</span>
              </span>
            )}
            {item.is_rutin === 1 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#0f3b7a] text-white">
                <CheckSquare className="w-3.5 h-3.5 text-amber-300" />
                <span>Kegiatan Rutin</span>
              </span>
            )}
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

        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xs">
          <div className="text-sm sm:text-base leading-relaxed text-slate-700 whitespace-pre-line">
            {item.deskripsi || 'Belum ada rincian tambahan untuk kegiatan ini.'}
          </div>
        </div>
      </div>
    </div>
  );
}
