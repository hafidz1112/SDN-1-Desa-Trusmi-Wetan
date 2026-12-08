'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  Mail,
  MapPin,
  GraduationCap,
  UserCheck,
} from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<'profil' | 'akademik' | null>(null);
  const [mobileProfilOpen, setMobileProfilOpen] = useState(false);
  const [mobileAkademikOpen, setMobileAkademikOpen] = useState(false);

  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [namaSekolah, setNamaSekolah] = useState('SDN 1 Trusmi Wetan');
  const [kepalaSekolah, setKepalaSekolah] = useState('Hj. Marpuah, S.Pd.');
  const [emailPublik, setEmailPublik] = useState('sdn1trusmiwetan@gmail.com');
  const [spmbDibuka, setSpmbDibuka] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    fetch('/api/settings?type=all')
      .then((res) => res.json())
      .then((data) => {
        if (!data?.success || !data.data) return;
        const { identity, profile, contact, spmb } = data.data;
        if (identity?.logo_url) setLogoUrl(identity.logo_url);
        if (identity?.nama_sekolah) setNamaSekolah(identity.nama_sekolah);
        if (profile?.nama_kepala_sekolah) setKepalaSekolah(profile.nama_kepala_sekolah);
        if (contact?.email_publik) setEmailPublik(contact.email_publik);
        if (spmb?.status_pendaftaran) setSpmbDibuka(spmb.status_pendaftaran === 'dibuka');
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!openDesktopMenu && !mobileMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDesktopMenu, mobileMenuOpen]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const isProfilActive = isActive('/profil') || isActive('/identitas');
  const isAkademikActive =
    isActive('/kelas-guru') || isActive('/ekstrakurikuler') || isActive('/sarana-prasarana');

  const navLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap ${
      active
        ? 'text-[#1d4ed8] bg-blue-50'
        : 'text-slate-700 hover:text-[#1d4ed8] hover:bg-slate-50'
    }`;

  return (
    <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50">
      {/* Top Info Bar */}
      <div className="bg-[#0f3b7a] text-blue-100 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <span className="flex items-center gap-1.5 text-white/95 font-medium truncate">
              <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">
                <span className="hidden sm:inline text-blue-200 font-normal">Kepala Sekolah: </span>
                {kepalaSekolah}
              </span>
            </span>
            {emailPublik && (
              <a
                href={`mailto:${emailPublik}`}
                className="hidden md:flex items-center gap-1.5 text-blue-100 hover:text-amber-300 transition-colors shrink-0"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{emailPublik}</span>
              </a>
            )}
            <span className="hidden xl:flex items-center gap-1.5 text-blue-200/90 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Kec. Plered, Kab. Cirebon</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin/login"
              className="text-blue-100 hover:text-amber-300 font-medium transition-colors whitespace-nowrap"
            >
              Portal Admin
            </Link>
            <span className="hidden sm:inline text-blue-400/40">|</span>
            <Link
              href="/spmb"
              className="hidden sm:inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-2.5 py-1 rounded-md text-[11px] transition-colors whitespace-nowrap"
            >
              {spmbDibuka && <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />}
              <span>Info SPMB</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-4">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 group min-w-0"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 bg-white rounded-xl p-1 border border-slate-200/80 shadow-xs flex items-center justify-center overflow-hidden">
              <ImageWithFallback
                src={logoUrl || '/images/logo.svg'}
                fallbackSrc="/images/logo.svg"
                alt={`Logo ${namaSekolah}`}
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="min-w-0">
              <span className="block text-base sm:text-lg font-extrabold text-[#0f3b7a] tracking-tight group-hover:text-blue-700 transition-colors leading-tight truncate">
                {namaSekolah}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                Kec. Plered, Kab. Cirebon
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (lg+) */}
          <nav
            ref={navRef}
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1"
          >
            <Link href="/" className={navLinkClass(isActive('/'))}>
              Beranda
            </Link>

            {/* Profil Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDesktopMenu((prev) => (prev === 'profil' ? null : 'profil'))
                }
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(isProfilActive)}`}
                aria-expanded={openDesktopMenu === 'profil'}
                aria-haspopup="menu"
              >
                <span>Profil</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openDesktopMenu === 'profil' ? 'rotate-180 text-[#1d4ed8]' : 'text-slate-400'
                  }`}
                />
              </button>
              {openDesktopMenu === 'profil' && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200/90 py-1.5 z-50">
                  <Link
                    href="/profil"
                    onClick={() => setOpenDesktopMenu(null)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive('/profil')
                        ? 'bg-blue-50 text-[#1d4ed8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    Profil &amp; Visi Misi
                  </Link>
                  <Link
                    href="/identitas"
                    onClick={() => setOpenDesktopMenu(null)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive('/identitas')
                        ? 'bg-blue-50 text-[#1d4ed8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    Identitas &amp; Akreditasi
                  </Link>
                </div>
              )}
            </div>

            {/* Akademik Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDesktopMenu((prev) => (prev === 'akademik' ? null : 'akademik'))
                }
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(isAkademikActive)}`}
                aria-expanded={openDesktopMenu === 'akademik'}
                aria-haspopup="menu"
              >
                <span>Akademik</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openDesktopMenu === 'akademik'
                      ? 'rotate-180 text-[#1d4ed8]'
                      : 'text-slate-400'
                  }`}
                />
              </button>
              {openDesktopMenu === 'akademik' && (
                <div className="absolute left-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-slate-200/90 py-1.5 z-50">
                  <Link
                    href="/kelas-guru"
                    onClick={() => setOpenDesktopMenu(null)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive('/kelas-guru')
                        ? 'bg-blue-50 text-[#1d4ed8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    Kelas &amp; Dewan Guru
                  </Link>
                  <Link
                    href="/ekstrakurikuler"
                    onClick={() => setOpenDesktopMenu(null)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive('/ekstrakurikuler')
                        ? 'bg-blue-50 text-[#1d4ed8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    Ekstrakurikuler
                  </Link>
                  <Link
                    href="/sarana-prasarana"
                    onClick={() => setOpenDesktopMenu(null)}
                    className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive('/sarana-prasarana')
                        ? 'bg-blue-50 text-[#1d4ed8] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]'
                    }`}
                  >
                    Sarana &amp; Prasarana
                  </Link>
                </div>
              )}
            </div>

            <Link href="/kegiatan" className={navLinkClass(isActive('/kegiatan'))}>
              Kegiatan
            </Link>
            <Link href="/prestasi" className={navLinkClass(isActive('/prestasi'))}>
              Prestasi
            </Link>
            <Link href="/berita" className={navLinkClass(isActive('/berita'))}>
              Berita
            </Link>
            <Link href="/galeri" className={navLinkClass(isActive('/galeri'))}>
              Galeri
            </Link>
            <Link href="/hubungi-kami" className={navLinkClass(isActive('/hubungi-kami'))}>
              Kontak
            </Link>

            <Link
              href="/spmb"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-[13px] transition-colors shadow-xs whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span>SPMB</span>
            </Link>
          </nav>

          {/* Mobile Menu Trigger (< lg) */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/spmb"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1d4ed8] text-white font-bold text-xs"
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
              <span>SPMB</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              className="p-2.5 rounded-lg text-slate-700 hover:text-[#1d4ed8] hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-xl max-h-[calc(100dvh-110px)] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/') ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Beranda
          </Link>

          {/* Mobile Profil Submenu */}
          <div>
            <button
              type="button"
              onClick={() => setMobileProfilOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                isProfilActive ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
              }`}
              aria-expanded={mobileProfilOpen}
            >
              <span>Profil Sekolah</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileProfilOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileProfilOpen && (
              <div className="mt-1 ml-4 pl-3 border-l-2 border-blue-200 space-y-1">
                <Link
                  href="/profil"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    isActive('/profil')
                      ? 'text-[#1d4ed8] font-semibold bg-blue-50/60'
                      : 'text-slate-600 hover:text-[#1d4ed8]'
                  }`}
                >
                  Profil &amp; Visi Misi
                </Link>
                <Link
                  href="/identitas"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    isActive('/identitas')
                      ? 'text-[#1d4ed8] font-semibold bg-blue-50/60'
                      : 'text-slate-600 hover:text-[#1d4ed8]'
                  }`}
                >
                  Identitas &amp; Akreditasi
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Akademik Submenu */}
          <div>
            <button
              type="button"
              onClick={() => setMobileAkademikOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                isAkademikActive ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
              }`}
              aria-expanded={mobileAkademikOpen}
            >
              <span>Akademik</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileAkademikOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileAkademikOpen && (
              <div className="mt-1 ml-4 pl-3 border-l-2 border-blue-200 space-y-1">
                <Link
                  href="/kelas-guru"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    isActive('/kelas-guru')
                      ? 'text-[#1d4ed8] font-semibold bg-blue-50/60'
                      : 'text-slate-600 hover:text-[#1d4ed8]'
                  }`}
                >
                  Kelas &amp; Dewan Guru
                </Link>
                <Link
                  href="/ekstrakurikuler"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    isActive('/ekstrakurikuler')
                      ? 'text-[#1d4ed8] font-semibold bg-blue-50/60'
                      : 'text-slate-600 hover:text-[#1d4ed8]'
                  }`}
                >
                  Ekstrakurikuler
                </Link>
                <Link
                  href="/sarana-prasarana"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    isActive('/sarana-prasarana')
                      ? 'text-[#1d4ed8] font-semibold bg-blue-50/60'
                      : 'text-slate-600 hover:text-[#1d4ed8]'
                  }`}
                >
                  Sarana &amp; Prasarana
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/kegiatan"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/kegiatan') ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Kegiatan Sekolah
          </Link>

          <Link
            href="/prestasi"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/prestasi') ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Prestasi Siswa
          </Link>

          <Link
            href="/berita"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/berita') ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Berita &amp; Pengumuman
          </Link>

          <Link
            href="/galeri"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/galeri') ? 'bg-blue-50 text-[#1d4ed8]' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Galeri Foto
          </Link>

          <Link
            href="/hubungi-kami"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/hubungi-kami')
                ? 'bg-blue-50 text-[#1d4ed8]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Hubungi Kami
          </Link>

          <div className="pt-3 mt-2 border-t border-slate-100">
            <Link
              href="/spmb"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Informasi Pendaftaran SPMB</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
