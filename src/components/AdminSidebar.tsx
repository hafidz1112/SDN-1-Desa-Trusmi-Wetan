'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Building2,
  Clock,
  UserCheck,
  Home,
  PhoneCall,
  GraduationCap,
  FileText,
  Trophy,
  CalendarDays,
  Images,
  ClipboardList,
  CalendarCheck,
  FileSpreadsheet,
  Target,
  Sparkles,
  School,
  Users,
  Layers,
  KeyRound,
  History,
  LogOut,
  ExternalLink,
  X,
} from 'lucide-react';

interface SidebarProps {
  onCloseMobile?: () => void;
  highlightGroup?: string;
  highlightHref?: string;
}

export default function AdminSidebar({
  onCloseMobile,
  highlightGroup,
  highlightHref,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!highlightGroup && !highlightHref) return;
    const container = navContainerRef.current;
    if (!container) return;
    const target = container.querySelector('[data-tour-highlighted="true"]');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightGroup, highlightHref]);

  useEffect(() => {
    fetch('/api/settings?type=identity')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data?.identity?.logo_url) {
          setLogoUrl(data.data.identity.logo_url);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    if (confirm('Yakin ingin keluar dari dashboard admin?')) {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    }
  };

  const navGroups = [
    {
      title: 'Utama',
      items: [
        { label: 'Ringkasan Dashboard', href: '/admin', icon: LayoutDashboard },
        { label: 'Buku Panduan Admin', href: '/admin/panduan', icon: BookOpen },
      ],
    },
    {
      title: 'Profil Sekolah',
      items: [
        { label: 'Identitas Sekolah', href: '/admin/identitas', icon: Building2 },
        { label: 'Profil & Sambutan', href: '/admin/profil', icon: UserCheck },
        { label: 'Poin Visi & Misi', href: '/admin/misi', icon: Target },
        { label: 'Pengaturan Beranda', href: '/admin/beranda', icon: Home },
        { label: 'Jam Operasional', href: '/admin/jam-operasional', icon: Clock },
        { label: 'Kontak & Medsos', href: '/admin/kontak', icon: PhoneCall },
      ],
    },
    {
      title: 'Penerimaan Siswa (SPMB)',
      items: [
        { label: 'Pengaturan Status SPMB', href: '/admin/spmb-pengaturan', icon: GraduationCap },
        { label: 'Jadwal Pelaksanaan SPMB', href: '/admin/spmb-jadwal', icon: CalendarCheck },
        { label: 'Persyaratan Pendaftaran', href: '/admin/spmb-persyaratan', icon: ClipboardList },
        { label: 'Pamflet & Brosur SPMB', href: '/admin/pamflet', icon: FileSpreadsheet },
      ],
    },
    {
      title: 'Publikasi & Konten',
      items: [
        { label: 'Berita & Pengumuman', href: '/admin/berita', icon: FileText },
        { label: 'Prestasi Siswa', href: '/admin/prestasi', icon: Trophy },
        { label: 'Kegiatan Sekolah', href: '/admin/kegiatan', icon: CalendarDays },
        { label: 'Galeri Foto', href: '/admin/galeri', icon: Images },
      ],
    },
    {
      title: 'Akademik & Fasilitas',
      items: [
        { label: 'Guru & Tenaga Pendidik', href: '/admin/guru', icon: Users },
        { label: 'Kelas & Rombel', href: '/admin/kelas', icon: Layers },
        { label: 'Ekstrakurikuler', href: '/admin/ekstrakurikuler', icon: Sparkles },
        { label: 'Sarana & Prasarana', href: '/admin/fasilitas', icon: School },
      ],
    },
    {
      title: 'Sistem',
      items: [
        { label: 'Manajemen User', href: '/admin/users', icon: Users },
{ label: 'Ubah Kata Sandi', href: '/admin/kata-sandi', icon: KeyRound },
        { label: 'Catatan Aktivitas', href: '/admin/audit-logs', icon: History },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800">
      {/* Brand header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <Link href="/admin" onClick={onCloseMobile} className="flex items-center space-x-3">
          <div className="w-10 h-10 relative flex-shrink-0 bg-white rounded-xl p-1.5 shadow-sm border border-slate-700/60 flex items-center justify-center overflow-hidden">
            <ImageWithFallback
              src={logoUrl || '/images/logo.svg'}
              fallbackSrc="/images/logo.svg"
              alt="Logo"
              fill
              className="object-contain p-0.5"
            />
          </div>
          <div>
            <span className="block font-bold text-white text-sm leading-tight">
              ADMIN PANEL
            </span>
            <span className="block text-xs text-amber-400 font-medium">
              SDN 1 Trusmi Wetan
            </span>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation list */}
      <div
        ref={navContainerRef}
        className="flex-1 overflow-y-auto px-3 py-4 space-y-6 text-sm"
      >
        {navGroups.map((group, idx) => {
          const isGroupHighlighted = highlightGroup === group.title;
          return (
            <div
              key={idx}
              data-tour-highlighted={isGroupHighlighted ? 'true' : undefined}
              className={`transition-all duration-300 ${
                isGroupHighlighted
                  ? 'bg-blue-950/90 ring-2 ring-amber-400 rounded-xl p-2 -mx-1 shadow-lg shadow-amber-500/10'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between px-3 mb-2">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isGroupHighlighted ? 'text-amber-300' : 'text-slate-500'
                  }`}
                >
                  {group.title}
                </span>
                {isGroupHighlighted && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-extrabold uppercase tracking-wider">
                    Fokus
                  </span>
                )}
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  const isItemHighlighted = highlightHref === item.href;
                  return (
                    <li
                      key={item.href}
                      data-tour-highlighted={isItemHighlighted ? 'true' : undefined}
                    >
                      <Link
                        href={item.href}
                        onClick={onCloseMobile}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg transition-all font-medium ${
                          isItemHighlighted
                            ? 'bg-amber-400/20 text-white ring-2 ring-amber-400 shadow-sm'
                            : active
                            ? 'bg-blue-600 text-white shadow-sm'
                            : isGroupHighlighted
                            ? 'text-blue-100 hover:text-white hover:bg-blue-900/60'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 flex-shrink-0 ${
                              isItemHighlighted
                                ? 'text-amber-300'
                                : active
                                ? 'text-white'
                                : isGroupHighlighted
                                ? 'text-amber-300/90'
                                : 'text-slate-400'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {isItemHighlighted && (
                          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Footer action */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between w-full px-3 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            Buka Website Publik
          </span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold text-red-400 hover:text-white hover:bg-red-600/80 rounded-lg transition-colors text-left"
        >
          <LogOut className="w-3.5 h-3.5" />
          Keluar (Logout)
        </button>
      </div>
    </aside>
  );
}
