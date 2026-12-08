'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';
import {
  MapPin,
  Mail,
  Clock,
  ChevronRight,
  UserCheck,
  MessageCircle,
  Phone,
} from 'lucide-react';

export default function Footer() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [namaSekolah, setNamaSekolah] = useState('SDN 1 Trusmi Wetan');
  const [npsn, setNpsn] = useState('20215577');
  const [akreditasi, setAkreditasi] = useState('A');
  const [alamat, setAlamat] = useState(
    'Desa Trusmi Wetan, Kec. Plered, Kabupaten Cirebon, Jawa Barat 45154'
  );
  const [kepalaSekolah, setKepalaSekolah] = useState('Hj. Marpuah, S.Pd.');
  const [emailPublik, setEmailPublik] = useState('sdn1trusmiwetan@gmail.com');
  const [whatsapp, setWhatsapp] = useState('6281234567890');
  const [telepon, setTelepon] = useState('');

  useEffect(() => {
    fetch('/api/settings?type=all')
      .then((res) => res.json())
      .then((data) => {
        if (!data?.success || !data.data) return;
        const { identity, profile, contact } = data.data;
        if (identity?.logo_url) setLogoUrl(identity.logo_url);
        if (identity?.nama_sekolah) setNamaSekolah(identity.nama_sekolah);
        if (identity?.npsn) setNpsn(identity.npsn);
        if (identity?.akreditasi) setAkreditasi(identity.akreditasi);
        if (identity?.alamat) setAlamat(identity.alamat);
        if (profile?.nama_kepala_sekolah) setKepalaSekolah(profile.nama_kepala_sekolah);
        if (contact?.email_publik) setEmailPublik(contact.email_publik);
        if (contact?.whatsapp) setWhatsapp(contact.whatsapp);
        if (contact?.telepon_publik) setTelepon(contact.telepon_publik);
      })
      .catch(() => {});
  }, []);

  const waClean = whatsapp.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[#081d3d] text-blue-100/90 pt-12 sm:pt-16 pb-8 border-t border-blue-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10">
          {/* Identitas */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-xl p-1.5 border border-white/20 shadow-xs flex items-center justify-center relative overflow-hidden shrink-0">
                <ImageWithFallback
                  src={logoUrl || '/images/logo.svg'}
                  fallbackSrc="/images/logo.svg"
                  alt={`Logo ${namaSekolah}`}
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <div className="min-w-0">
                <span className="block text-base font-extrabold text-white tracking-tight leading-tight">
                  {namaSekolah}
                </span>
                <span className="block text-xs font-medium text-amber-300 mt-0.5">
                  NPSN {npsn} | Akreditasi {akreditasi}
                </span>
              </div>
            </div>

            <p className="text-sm text-blue-200/80 leading-relaxed">
              Portal informasi resmi sekolah dasar negeri di Desa Trusmi Wetan, Kecamatan Plered, Kabupaten Cirebon.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {waClean && (
                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-950 hover:bg-emerald-600 text-blue-100 hover:text-white text-xs font-semibold transition-colors border border-blue-800/60"
                  aria-label="WhatsApp Resmi Sekolah"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              {emailPublik && (
                <a
                  href={`mailto:${emailPublik}`}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-950 hover:bg-amber-400 text-blue-100 hover:text-slate-950 text-xs font-semibold transition-colors border border-blue-800/60"
                  aria-label="Email Resmi Sekolah"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              )}
            </div>
          </div>

          {/* Profil & Akademik */}
          <div>
            <h3 className="text-amber-300 font-bold text-xs uppercase tracking-wider mb-4 pb-2 border-b border-blue-800/60 inline-block">
              Profil &amp; Akademik
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/profil', label: 'Profil & Visi Misi' },
                { href: '/identitas', label: 'Identitas & Akreditasi' },
                { href: '/kelas-guru', label: 'Kelas & Dewan Guru' },
                { href: '/sarana-prasarana', label: 'Sarana & Prasarana' },
                { href: '/ekstrakurikuler', label: 'Ekstrakurikuler' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 text-blue-100/85"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi Publik */}
          <div>
            <h3 className="text-amber-300 font-bold text-xs uppercase tracking-wider mb-4 pb-2 border-b border-blue-800/60 inline-block">
              Informasi Publik
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/spmb', label: 'Pendaftaran Murid Baru (SPMB)', highlight: true },
                { href: '/berita', label: 'Berita & Pengumuman' },
                { href: '/kegiatan', label: 'Kegiatan Sekolah' },
                { href: '/prestasi', label: 'Prestasi Siswa' },
                { href: '/galeri', label: 'Galeri Dokumentasi' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 ${
                      item.highlight ? 'text-amber-300 font-semibold' : 'text-blue-100/85'
                    }`}
                  >
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 ${
                        item.highlight ? 'text-amber-300' : 'text-blue-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kantor Sekolah */}
          <div>
            <h3 className="text-amber-300 font-bold text-xs uppercase tracking-wider mb-4 pb-2 border-b border-blue-800/60 inline-block">
              Kantor Sekolah
            </h3>
            <ul className="space-y-3 text-sm text-blue-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span className="leading-relaxed">{alamat}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-medium text-white">{kepalaSekolah}</span>
              </li>
              {telepon && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{telepon}</span>
                </li>
              )}
              {emailPublik && (
                <li className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="break-all">{emailPublik}</span>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Senin - Sabtu, 07.00 - 12.10 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-blue-900/50 text-xs text-blue-200/70 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} {namaSekolah}. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/hubungi-kami" className="hover:text-amber-300 transition-colors">
              Peta Lokasi
            </Link>
            <Link href="/spmb" className="hover:text-amber-300 transition-colors">
              Persyaratan SPMB
            </Link>
            <Link href="/admin/login" className="hover:text-amber-300 transition-colors font-semibold text-blue-100">
              Portal Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
