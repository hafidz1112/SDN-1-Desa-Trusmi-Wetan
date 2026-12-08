import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  FileText,
  Download,
  AlertCircle,
  Clock,
  MapPin,
  MessageCircle,
  UserCheck,
} from 'lucide-react';
import { query, queryOne } from '@/lib/db';
import { formatFileSize, formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

async function getSpmbData() {
  const [settings, requirements, schedules, brochures, contact, identity, profile] =
    await Promise.all([
      queryOne('SELECT * FROM spmb_settings LIMIT 1'),
      query(`
        SELECT * FROM spmb_requirements
        WHERE status = 'terbit'
        ORDER BY urutan ASC, id ASC
      `),
      query(`
        SELECT * FROM spmb_schedules
        WHERE status = 'terbit'
        ORDER BY tanggal_mulai ASC
      `),
      query(`
        SELECT b.*, m.file_path, m.original_name, m.size_bytes as file_size
        FROM brochures b
        JOIN media m ON b.media_id = m.id
        WHERE b.status = 'terbit'
        ORDER BY b.tahun DESC, b.id DESC
      `),
      queryOne('SELECT * FROM contact_info LIMIT 1'),
      queryOne('SELECT * FROM school_identity LIMIT 1'),
      queryOne('SELECT nama_kepala_sekolah FROM school_profile LIMIT 1'),
    ]);

  return {
    settings: settings || {
      status_pendaftaran: 'ditutup',
      teks_pengantar: 'Informasi Penerimaan Murid Baru (SPMB) SDN 1 Trusmi Wetan.',
      info_pip_kip:
        'SDN 1 Trusmi Wetan membantu pengajuan bantuan PIP/KIP bagi siswa dari keluarga yang membutuhkan.',
    },
    requirements,
    schedules,
    brochures,
    contact: contact || {},
    identity: identity || {},
    kepalaSekolah: profile?.nama_kepala_sekolah || 'Hj. Marpuah, S.Pd.',
  };
}

export default async function SpmbPage() {
  const { settings, requirements, schedules, brochures, contact, identity, kepalaSekolah } =
    await getSpmbData();
  const isOpen = settings.status_pendaftaran === 'dibuka';
  const waClean = contact.whatsapp ? String(contact.whatsapp).replace(/[^0-9]/g, '') : '';

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0f3b7a] rounded-2xl p-6 sm:p-10 lg:p-12 text-white shadow-md relative overflow-hidden">
          <div className="hidden sm:block absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10 pointer-events-none">
            <GraduationCap className="w-72 h-72" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/20">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              <span>
                Status SPMB: {isOpen ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Sistem Penerimaan Murid Baru (SPMB)
            </h1>

            <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
              {settings.teks_pengantar ||
                'Pendaftaran murid baru dilakukan langsung di sekolah tanpa biaya pendaftaran.'}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {waClean && (
                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-xl font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hubungi Panitia via WhatsApp</span>
                </a>
              )}
              <Link
                href="/hubungi-kami"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                <Clock className="w-4 h-4" />
                <span>Lihat Jam Pelayanan</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Content + Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {/* Jadwal */}
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#1d4ed8] shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Jadwal Pelaksanaan
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Tahap penyerahan berkas dan daftar ulang
                </p>
              </div>
            </div>

            {schedules.length === 0 ? (
              <p className="text-sm text-slate-500">Jadwal resmi belum diumumkan.</p>
            ) : (
              <div className="space-y-4">
                {schedules.map((sch: Record<string, string | number | null>) => {
                  const labelTahap =
                    sch.tahap === 'pendaftaran'
                      ? 'Pendaftaran Berkas'
                      : sch.tahap === 'daftar_ulang'
                      ? 'Daftar Ulang'
                      : String(sch.tahap || '');

                  return (
                    <div
                      key={String(sch.id)}
                      className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-slate-50/70 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1d4ed8] bg-blue-100 px-3 py-1 rounded-lg">
                          {labelTahap}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />
                          <span>
                            {formatTanggalIndonesia(sch.tanggal_mulai as string)}
                            {sch.tanggal_selesai
                              ? ` s.d. ${formatTanggalIndonesia(sch.tanggal_selesai as string)}`
                              : ''}
                          </span>
                        </span>
                      </div>
                      {sch.keterangan && (
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {String(sch.keterangan)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Persyaratan */}
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#1d4ed8] shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Persyaratan Dokumen
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Berkas yang dibawa ke ruang panitia SPMB
                </p>
              </div>
            </div>

            {requirements.length === 0 ? (
              <p className="text-sm text-slate-500">Daftar persyaratan belum tersedia.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {requirements.map((req: Record<string, string | number | null>, idx: number) => (
                  <div
                    key={String(req.id)}
                    className="p-4 rounded-xl border border-slate-200 bg-white flex items-start gap-3"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-[#1d4ed8] text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {String(req.nama_dokumen)}
                      </h3>
                      {req.keterangan && (
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {String(req.keterangan)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Info PIP / KIP */}
          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-amber-950">
                Bantuan Siswa (PIP / KIP / PKH)
              </h2>
            </div>

            <p className="text-sm text-amber-950/90 leading-relaxed whitespace-pre-line">
              {settings.info_pip_kip ||
                'Sekolah mendampingi pengusulan Program Indonesia Pintar (PIP) bagi peserta didik pemegang KIP, PKH, atau KKS tanpa biaya.'}
            </p>
            <div className="bg-white/80 rounded-xl p-3.5 border border-amber-200/80 text-xs sm:text-sm text-amber-950">
              <strong>Catatan:</strong> Lampirkan fotokopi kartu KIP/PKH/KKS saat menyerahkan berkas pendaftaran di sekolah.
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Pamflet */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
              <Download className="w-5 h-5 text-[#1d4ed8]" />
              <h2>Unduh Pamflet SPMB</h2>
            </div>

            {brochures.length === 0 ? (
              <div className="text-center py-6 text-slate-400">
                <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                <p className="text-xs sm:text-sm text-slate-500">
                  Pamflet digital belum diunggah.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {brochures.map((br: Record<string, string | number | null>) => (
                  <a
                    key={String(br.id)}
                    href={String(br.file_path)}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#1d4ed8] transition-colors leading-snug">
                        {String(br.judul)}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Tahun {String(br.tahun || '-')} | {formatFileSize(Number(br.file_size))}
                      </p>
                    </div>
                    <span className="p-2 rounded-lg bg-slate-100 group-hover:bg-[#1d4ed8] group-hover:text-white text-slate-600 transition-colors shrink-0">
                      <Download className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Lokasi Pendaftaran */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">
              Lokasi Pendaftaran
            </h2>

            <div className="space-y-3.5 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1d4ed8] shrink-0 mt-1" />
                <span className="leading-relaxed">
                  <strong className="text-slate-900 block">
                    {identity.nama_sekolah || 'SDN 1 Trusmi Wetan'}
                  </strong>
                  {identity.alamat ||
                    'Desa Trusmi Wetan, Kec. Plered, Kab. Cirebon, Jawa Barat 45154'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#1d4ed8] shrink-0" />
                <span>Senin - Jumat, 08.00 - 12.00 WIB</span>
              </div>
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-[#1d4ed8] shrink-0" />
                <span>Kepala Sekolah: {kepalaSekolah}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/hubungi-kami"
                className="block text-center w-full py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                Lihat Peta &amp; Kontak Lengkap
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
