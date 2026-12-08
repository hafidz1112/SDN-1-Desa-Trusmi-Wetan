import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Trophy, ArrowLeft } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { queryOne } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface DetailPrestasiProps {
  params: Promise<{ id: string }>;
}

async function getDetailPrestasi(id: string) {
  return await queryOne(
    `
      SELECT a.*, m.file_path as foto_url
      FROM achievements a
      LEFT JOIN media m ON a.media_id = m.id
      WHERE a.id = ? AND a.status = 'terbit'
      LIMIT 1
    `,
    [id]
  );
}

export default async function DetailPrestasiPage({ params }: DetailPrestasiProps) {
  const { id } = await params;
  const item = await getDetailPrestasi(id);

  if (!item) {
    notFound();
  }

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="space-y-4">
          <Link
            href="/prestasi"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Prestasi</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400 text-slate-950 text-xs font-bold rounded-lg">
              <Trophy className="w-3.5 h-3.5" />
              <span>Tingkat {item.tingkat || 'Sekolah'}</span>
            </span>
            {item.tahun && (
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Tahun {item.tahun}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f3b7a] leading-tight">
            {item.nama_prestasi}
          </h1>
        </div>

        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <ImageWithFallback
            src={item.foto_url}
            alt={item.nama_prestasi}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Rincian Kejuaraan
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <dt className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Nama Peraih
              </dt>
              <dd className="font-bold text-slate-900 text-sm sm:text-base mt-1">
                {item.peraih || 'Siswa SDN 1 Trusmi Wetan'}
              </dd>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <dt className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Tingkat Penyelenggaraan
              </dt>
              <dd className="font-bold text-slate-900 text-sm sm:text-base mt-1">
                {item.tingkat || 'Sekolah'}
              </dd>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <dt className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Tahun Perolehan
              </dt>
              <dd className="font-bold text-slate-900 text-sm sm:text-base mt-1">
                {item.tahun || '-'}
              </dd>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <dt className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Penyelenggara
              </dt>
              <dd className="font-bold text-slate-900 text-sm sm:text-base mt-1">
                Dinas Pendidikan / Panitia Lomba
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
