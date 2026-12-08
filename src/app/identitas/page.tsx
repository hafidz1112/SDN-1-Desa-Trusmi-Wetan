import React from 'react';
import { Award, MapPin, ExternalLink } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { queryOne } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getIdentityData() {
  return await queryOne(`
    SELECT s.*, m.file_path as logo_url
    FROM school_identity s
    LEFT JOIN media m ON s.logo_media_id = m.id
    LIMIT 1
  `);
}

export default async function IdentitasPage() {
  const identity = await getIdentityData();

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Data Pokok Sekolah
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Identitas &amp; Akreditasi Sekolah
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Informasi kelembagaan resmi sekolah berdasarkan data pokok pendidikan.
          </p>
        </div>

        {/* Identity Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          <div className="p-6 sm:p-8 flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 relative overflow-hidden">
              <ImageWithFallback
                src={identity?.logo_url || '/images/logo.svg'}
                fallbackSrc="/images/logo.svg"
                alt={identity?.nama_sekolah || 'Logo Sekolah'}
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                Nama Resmi Sekolah
              </span>
              <span className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-0.5 block break-words">
                {identity?.nama_sekolah || 'SDN 1 Trusmi Wetan'}
              </span>
            </div>
          </div>

          <dl className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                NPSN
              </dt>
              <dd className="text-base sm:text-lg font-bold text-slate-900 mt-1 font-mono">
                {identity?.npsn || 'Belum tersedia'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Status Sekolah
              </dt>
              <dd className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                {identity?.status_sekolah || 'Belum tersedia'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Peringkat Akreditasi
              </dt>
              <dd className="mt-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <Award className="w-4 h-4" />
                  <span>
                    {identity?.akreditasi
                      ? `Akreditasi ${identity.akreditasi}`
                      : 'Belum tersedia'}
                  </span>
                </span>
              </dd>
            </div>
          </dl>

          <div className="p-6 sm:p-8 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 space-y-3 min-w-0">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  Alamat Lengkap
                </span>
                <p className="text-sm sm:text-base text-slate-800 mt-1 leading-relaxed">
                  {identity?.alamat ||
                    'Desa Trusmi Wetan, Kec. Plered, Kabupaten Cirebon, Jawa Barat 45154'}
                </p>
              </div>
              {identity?.maps_url && (
                <div>
                  <a
                    href={identity.maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-sm font-semibold text-[#1d4ed8] transition-colors"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
