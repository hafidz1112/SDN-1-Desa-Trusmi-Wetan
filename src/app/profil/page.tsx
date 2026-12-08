import React from 'react';
import { Target, Compass, BookOpen, Clock, UserCheck } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query, queryOne } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getProfileData() {
  const [profile, missions, identity] = await Promise.all([
    queryOne(`
      SELECT p.*,
        m1.file_path as foto_kepsek_url,
        m2.file_path as sejarah_foto_url
      FROM school_profile p
      LEFT JOIN media m1 ON p.foto_kepsek_media_id = m1.id
      LEFT JOIN media m2 ON p.sejarah_media_id = m2.id
      LIMIT 1
    `),
    query("SELECT * FROM missions WHERE status = 'terbit' ORDER BY urutan ASC, id ASC"),
    queryOne('SELECT nama_sekolah FROM school_identity LIMIT 1'),
  ]);

  return { profile, missions, namaSekolah: identity?.nama_sekolah || 'SDN 1 Trusmi Wetan' };
}

export default async function ProfilPage() {
  const { profile, missions, namaSekolah } = await getProfileData();

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-10 sm:space-y-14">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Profil Sekolah
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Profil {namaSekolah}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Sambutan kepala sekolah, rumusan visi dan misi, tujuan pendidikan, serta sejarah singkat sekolah.
          </p>
        </div>
      </div>

      {/* Sambutan Kepala Sekolah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xs border border-slate-200 bg-slate-100">
              <ImageWithFallback
                src={profile?.foto_kepsek_url}
                alt={profile?.nama_kepala_sekolah || 'Kepala Sekolah'}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                {profile?.nama_kepala_sekolah || 'Informasi belum tersedia'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Kepala Sekolah {namaSekolah}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 text-xs font-semibold rounded-lg">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Sambutan Kepala Sekolah</span>
            </div>
            <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {profile?.sambutan || 'Informasi sambutan belum tersedia.'}
            </div>
          </div>
        </div>
      </section>

      {/* Visi, Misi, dan Tujuan */}
      <section className="bg-white py-12 sm:py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Visi */}
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-xs font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>Visi Sekolah</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug">
              &ldquo;
              {profile?.visi ||
                'Terwujudnya Peserta Didik yang Berakhlak Mulia, Cerdas, Berprestasi, dan Berwawasan Lingkungan.'}
              &rdquo;
            </h2>
          </div>

          {/* Misi & Tujuan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5">
              <div className="flex items-center gap-2 text-[#0f3b7a] font-bold text-lg">
                <Target className="w-5 h-5 text-[#1d4ed8]" />
                <h3>Misi Sekolah</h3>
              </div>
              {missions.length === 0 ? (
                <p className="text-sm text-slate-500">Data misi belum tersedia.</p>
              ) : (
                <ol className="space-y-3.5 text-sm sm:text-base text-slate-700">
                  {missions.map((m, idx) => (
                    <li key={m.id} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-[#1d4ed8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{m.poin_misi}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5">
              <div className="flex items-center gap-2 text-[#0f3b7a] font-bold text-lg">
                <BookOpen className="w-5 h-5 text-[#1d4ed8]" />
                <h3>Tujuan Pendidikan</h3>
              </div>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {profile?.tujuan || 'Data tujuan pendidikan belum tersedia.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah Singkat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 text-xs font-semibold rounded-lg">
              <Clock className="w-3.5 h-3.5" />
              <span>Sejarah Sekolah</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Sejarah Singkat {namaSekolah}
            </h2>
            <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {profile?.sejarah ||
                `${namaSekolah} merupakan penggabungan tiga sekolah dasar di Desa Trusmi Wetan untuk menyatukan tenaga pendidik dan sarana pembelajaran.`}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <ImageWithFallback
                src={profile?.sejarah_foto_url}
                alt={`Gedung ${namaSekolah}`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
