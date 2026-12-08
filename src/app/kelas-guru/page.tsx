import React from 'react';
import { GraduationCap, Users } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getClassesAndStaffData() {
  const [classes, staff] = await Promise.all([
    query(`
      SELECT c.*, s.nama as wali_kelas_nama, s.jabatan as wali_kelas_jabatan
      FROM classes c
      LEFT JOIN staff s ON c.wali_kelas_id = s.id
      WHERE c.status = 'terbit'
      ORDER BY c.urutan ASC, c.id ASC
    `),
    query(`
      SELECT s.*, m.file_path as foto_url
      FROM staff s
      LEFT JOIN media m ON s.media_id = m.id
      WHERE s.status = 'terbit'
      ORDER BY s.urutan ASC, s.id ASC
    `),
  ]);

  let totalSiswa = 0;
  for (const c of classes) {
    if (c.jumlah_siswa) totalSiswa += Number(c.jumlah_siswa);
  }

  return { classes, staff, totalSiswa };
}

export default async function KelasDanGuruPage() {
  const { classes, staff, totalSiswa } = await getClassesAndStaffData();

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-12 sm:space-y-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Akademik
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Kelas &amp; Dewan Guru
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Daftar rombongan belajar aktif, penugasan wali kelas, serta pendidik dan tenaga kependidikan sekolah.
          </p>
        </div>
      </div>

      {/* Daftar Rombel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Daftar Rombongan Belajar
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {classes.length} rombongan belajar aktif tingkat kelas 1 sampai 6.
            </p>
          </div>
          <div className="self-start sm:self-auto px-4 py-2.5 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-[#1d4ed8] shrink-0" />
            <div className="text-xs">
              <span className="block text-slate-600">Total Siswa</span>
              <span className="font-extrabold text-[#0f3b7a] text-sm sm:text-base">
                {totalSiswa} Siswa
              </span>
            </div>
          </div>
        </div>

        {classes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
            Data rombongan belajar belum tersedia.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {classes.map((cls) => (
              <div
                key={cls.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-blue-300 transition-colors space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-lg bg-blue-50 text-[#0f3b7a] font-bold text-sm">
                    {cls.nama_rombel}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {cls.jumlah_siswa ? `${cls.jumlah_siswa} Siswa` : 'Belum diisi'}
                  </span>
                </div>
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-xs font-medium text-slate-400 block">
                    Wali Kelas
                  </span>
                  <span className="text-sm font-semibold text-slate-800 mt-0.5 block">
                    {cls.wali_kelas_nama || 'Belum ditentukan'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Dewan Guru */}
      <section className="bg-white py-12 sm:py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
                Pendidik &amp; Tenaga Kependidikan
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Dewan Guru &amp; Staf Sekolah
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Users className="w-4 h-4 text-[#1d4ed8]" />
              <span>{staff.length} Personel</span>
            </span>
          </div>

          {staff.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              Data dewan guru belum tersedia.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {staff.map((st) => (
                <div
                  key={st.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[4/4] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={st.foto_url}
                      alt={st.nama}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between text-center">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm leading-snug">
                        {st.nama}
                      </h3>
                      <p className="text-xs text-[#1d4ed8] font-semibold mt-1">
                        {st.jabatan}
                      </p>
                    </div>
                    {st.mata_pelajaran && (
                      <span className="text-xs text-slate-500 mt-2.5 block border-t border-slate-100 pt-2 leading-snug">
                        {st.mata_pelajaran}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
