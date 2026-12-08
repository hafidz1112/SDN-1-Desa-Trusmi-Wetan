import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  MessageCircle,
  Video,
  Info,
  UserCheck,
} from 'lucide-react';
import { query, queryOne } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getContactData() {
  const [contact, hours, identity, profile] = await Promise.all([
    queryOne('SELECT * FROM contact_info LIMIT 1'),
    query('SELECT * FROM operating_hours ORDER BY id ASC'),
    queryOne('SELECT * FROM school_identity LIMIT 1'),
    queryOne('SELECT nama_kepala_sekolah FROM school_profile LIMIT 1'),
  ]);

  return {
    contact: contact || {},
    hours: hours || [],
    identity: identity || {},
    kepalaSekolah: profile?.nama_kepala_sekolah || 'Hj. Marpuah, S.Pd.',
  };
}

export default async function HubungiKamiPage() {
  const { contact, hours, identity, kepalaSekolah } = await getContactData();
  const waClean = contact.whatsapp ? String(contact.whatsapp).replace(/[^0-9]/g, '') : '';

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Layanan Informasi
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Hubungi {identity.nama_sekolah || 'SDN 1 Trusmi Wetan'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Kanal komunikasi resmi, alamat sekolah, peta lokasi, dan jam pelayanan kantor tata usaha.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* WhatsApp */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3.5">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base">WhatsApp Layanan</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Informasi SPMB, legalisir, dan administrasi sekolah.
                </p>
                <p className="text-sm font-bold text-slate-900 mt-3 font-mono break-all">
                  {contact.whatsapp || 'Belum tersedia'}
                </p>
              </div>
              {waClean && (
                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={`https://wa.me/${waClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>Kirim pesan WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Telepon & Kepala Sekolah */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center mb-3.5">
                  {contact.telepon_publik ? (
                    <Phone className="w-5 h-5" />
                  ) : (
                    <UserCheck className="w-5 h-5" />
                  )}
                </div>
                <h2 className="font-bold text-slate-900 text-base">Kantor Tata Usaha</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Kepala Sekolah: <strong className="text-slate-700">{kepalaSekolah}</strong>
                </p>
                {contact.telepon_publik && (
                  <p className="text-sm font-bold text-slate-900 mt-3 font-mono">
                    {contact.telepon_publik}
                  </p>
                )}
              </div>
              <div className="pt-3 border-t border-slate-100">
                <Link
                  href="/profil"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
                >
                  <span>Lihat profil pimpinan</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3.5">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base">Email Resmi</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Korespondensi dinas dan pengiriman dokumen resmi.
                </p>
                <p className="text-sm font-bold text-slate-900 mt-3 font-mono break-all">
                  {contact.email_publik || 'Belum tersedia'}
                </p>
              </div>
              {contact.email_publik && (
                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={`mailto:${contact.email_publik}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
                  >
                    <span>Kirim email</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Media Sosial */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center mb-3.5">
                  <Video className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base">Media Sosial</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Dokumentasi kegiatan harian dan karya siswa.
                </p>
                <div className="flex flex-col gap-2.5 mt-3.5">
                  {contact.instagram_url && (
                    <a
                      href={contact.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-pink-600"
                    >
                      <span>Instagram Resmi</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {contact.tiktok_url && (
                    <a
                      href={contact.tiktok_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-slate-950"
                    >
                      <span>TikTok Resmi</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Alamat & Peta */}
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 text-[#1d4ed8] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Alamat &amp; Peta Lokasi
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Kunjungan langsung ke gedung sekolah
                  </p>
                </div>
              </div>

              {identity.maps_url && (
                <a
                  href={identity.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-blue-50 text-[#1d4ed8] hover:bg-blue-100 transition-colors"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="space-y-1 text-sm sm:text-base text-slate-700">
              <p className="font-bold text-slate-900">
                {identity.nama_sekolah || 'SDN 1 Trusmi Wetan'}
              </p>
              <p className="leading-relaxed">
                {identity.alamat ||
                  'Desa Trusmi Wetan, Kec. Plered, Kabupaten Cirebon, Jawa Barat 45154'}
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Peta Lokasi SDN 1 Trusmi Wetan"
                src="https://maps.google.com/maps?q=SDN%201%20Trusmi%20Wetan%20Plered%20Cirebon&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

          {/* Pemberitahuan */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Website ini tidak menyediakan formulir pesan daring. Untuk keperluan administrasi siswa, mutasi, legalisir, atau SPMB, silakan hubungi WhatsApp resmi sekolah atau datang langsung pada jam operasional.
            </p>
          </div>
        </div>

        {/* Right Column: Jam Operasional */}
        <aside className="lg:col-span-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#1d4ed8] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                  Jam Operasional
                </h2>
                <p className="text-xs text-slate-500">Pelayanan kantor &amp; pembelajaran</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {hours.map((h: Record<string, string | number | null>) => (
                <div
                  key={String(h.id)}
                  className="py-3 flex items-center justify-between text-sm"
                >
                  <span className="font-semibold text-slate-800">{String(h.hari)}</span>
                  {Number(h.is_libur) === 1 ? (
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                      Libur
                    </span>
                  ) : (
                    <span className="font-mono text-slate-600 text-xs sm:text-sm font-medium">
                      {String(h.jam_buka || '-')} - {String(h.jam_tutup || '-')} WIB
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4 text-xs sm:text-sm text-blue-950 leading-relaxed">
              Pelayanan tata usaha tutup pada hari libur nasional dan cuti bersama.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
