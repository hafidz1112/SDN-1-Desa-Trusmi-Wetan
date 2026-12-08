'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Building2,
  GraduationCap,
  FileText,
  Users,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

export interface TourStep {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlightGroup?: string;
  highlightHref?: string;
  icon: React.ComponentType<{ className?: string }>;
  menuHighlights: { name: string; purpose: string; href: string }[];
  tip?: string;
}

export const ADMIN_TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    badge: 'Mulai dari Sini',
    title: 'Kenali Buku Panduan Admin Terlebih Dahulu',
    description:
      'Sebelum mulai mengelola konten, mari kenali fungsi setiap kelompok menu di dashboard ini dalam 1 menit. Anda juga bisa membuka Buku Panduan Admin kapan saja dari menu samping.',
    highlightHref: '/admin/panduan',
    icon: BookOpen,
    menuHighlights: [
      {
        name: 'Buku Panduan Admin',
        purpose: 'Panduan lengkap langkah demi langkah untuk 19 menu, aturan unggah foto/PDF, dan solusi kendala umum.',
        href: '/admin/panduan',
      },
      {
        name: 'Ringkasan Dashboard',
        purpose: 'Pantau jumlah berita, prestasi, kegiatan, galeri, serta status pendaftaran SPMB secara cepat.',
        href: '/admin',
      },
    ],
    tip: 'Klik tombol Lanjut di bawah untuk mengenal fungsi setiap menu satu per satu.',
  },
  {
    id: 'profil',
    badge: 'Menu Profil Sekolah',
    title: 'Atur Identitas, Sambutan, Banner & Kontak',
    description:
      'Grup menu "Profil Sekolah" di sidebar kiri dipakai untuk mengelola informasi pokok yang tampil di halaman utama dan halaman profil sekolah.',
    highlightGroup: 'Profil Sekolah',
    icon: Building2,
    menuHighlights: [
      {
        name: 'Identitas Sekolah',
        purpose: 'Ganti logo sekolah, nama resmi, NPSN, akreditasi, alamat, dan tautan Google Maps.',
        href: '/admin/identitas',
      },
      {
        name: 'Profil & Sambutan + Poin Misi',
        purpose: 'Perbarui foto & sambutan Kepala Sekolah, sejarah, visi, tujuan, dan daftar misi.',
        href: '/admin/profil',
      },
      {
        name: 'Pengaturan Beranda',
        purpose: 'Ubah slide banner utama (Hero Slider), 4 kartu keunggulan, dan angka statistik beranda.',
        href: '/admin/beranda',
      },
      {
        name: 'Jam Operasional & Kontak',
        purpose: 'Atur jam buka sekolah, nomor WhatsApp resmi TU, email, Instagram, dan TikTok.',
        href: '/admin/kontak',
      },
    ],
    tip: 'Gunakan nomor resmi kantor TU di menu Kontak. Jangan mencantumkan nomor pribadi Kepala Sekolah.',
  },
  {
    id: 'spmb',
    badge: 'Menu Penerimaan Siswa',
    title: 'Kelola Informasi Pendaftaran SPMB',
    description:
      'Grup menu "Penerimaan Siswa (SPMB)" mengatur seluruh halaman informasi pendaftaran murid baru dan bantuan PIP/KIP.',
    highlightGroup: 'Penerimaan Siswa (SPMB)',
    icon: GraduationCap,
    menuHighlights: [
      {
        name: 'Pengaturan Status SPMB',
        purpose: 'Buka atau tutup status pendaftaran, atur teks pengantar, dan informasi bantuan PIP/KIP.',
        href: '/admin/spmb-pengaturan',
      },
      {
        name: 'Jadwal & Persyaratan SPMB',
        purpose: 'Tentukan tanggal pendaftaran, daftar ulang, serta daftar berkas yang harus dibawa wali murid.',
        href: '/admin/spmb-jadwal',
      },
      {
        name: 'Pamflet & Brosur SPMB',
        purpose: 'Unggah brosur resmi berformat PDF, JPG, atau PNG (maksimal 10 MB) agar bisa diunduh.',
        href: '/admin/pamflet',
      },
    ],
  },
  {
    id: 'publikasi',
    badge: 'Menu Publikasi & Konten',
    title: 'Terbitkan Berita, Prestasi, Kegiatan & Galeri',
    description:
      'Grup menu "Publikasi & Konten" digunakan sehari-hari untuk membagikan kabar terbaru, kejuaraan siswa, agenda rutin, dan dokumentasi foto.',
    highlightGroup: 'Publikasi & Konten',
    icon: FileText,
    menuHighlights: [
      {
        name: 'Berita & Pengumuman',
        purpose: 'Tulis kabar sekolah dan edaran orang tua. Pilih status Terbit agar tampil di website publik.',
        href: '/admin/berita',
      },
      {
        name: 'Prestasi Siswa',
        purpose: 'Catat piala dan piagam lomba siswa dari tingkat sekolah hingga nasional.',
        href: '/admin/prestasi',
      },
      {
        name: 'Kegiatan Sekolah',
        purpose: 'Dokumentasikan acara sekolah. Centang "Kegiatan Rutin" agar tampil khusus di Beranda.',
        href: '/admin/kegiatan',
      },
      {
        name: 'Galeri Foto',
        purpose: 'Buat album terlebih dahulu lalu unggah foto dokumentasi (maksimal 5 MB per foto).',
        href: '/admin/galeri',
      },
    ],
    tip: 'Ingin menyimpan tulisan tanpa langsung tayang? Pilih status "Draf", lalu ubah ke "Terbit" jika sudah siap.',
  },
  {
    id: 'akademik',
    badge: 'Menu Akademik & Fasilitas',
    title: 'Kelola Dewan Guru, Rombel, Ekskul & Sarana',
    description:
      'Grup menu "Akademik & Fasilitas" menyimpan struktur pengajar, daftar kelas belajar, kegiatan bakat minat, dan sarana prasarana sekolah.',
    highlightGroup: 'Akademik & Fasilitas',
    icon: Users,
    menuHighlights: [
      {
        name: 'Guru & Tenaga Pendidik',
        purpose: 'Tambahkan profil Kepala Sekolah, guru kelas, guru mapel, dan operator sekolah.',
        href: '/admin/guru',
      },
      {
        name: 'Kelas & Rombel',
        purpose: 'Atur rombel kelas 1 sampai 6, pilih wali kelas dari data guru, dan masukkan jumlah siswa.',
        href: '/admin/kelas',
      },
      {
        name: 'Ekstrakurikuler & Sarana Prasarana',
        purpose: 'Kelola jadwal latihan ekskul, nama pembina, serta inventaris ruang kelas dan fasilitas.',
        href: '/admin/ekstrakurikuler',
      },
    ],
    tip: 'Isi menu Guru & Tenaga Pendidik lebih dulu sebelum mengatur Kelas & Rombel agar nama wali kelas muncul di pilihan.',
  },
  {
    id: 'sistem',
    badge: 'Menu Keamanan & Sistem',
    title: 'Jaga Keamanan Akun & Pantau Riwayat',
    description:
      'Grup menu "Sistem" membantu Anda memperbarui kata sandi admin dan mengecek riwayat seluruh perubahan data.',
    highlightGroup: 'Sistem',
    icon: ShieldCheck,
    menuHighlights: [
      {
        name: 'Ubah Kata Sandi',
        purpose: 'Ganti kata sandi secara berkala (minimal 8 karakter gabungan huruf dan angka).',
        href: '/admin/kata-sandi',
      },
      {
        name: 'Catatan Aktivitas',
        purpose: 'Lihat log waktu login serta riwayat penambahan, pengubahan, dan penghapusan konten.',
        href: '/admin/audit-logs',
      },
    ],
    tip: 'Demi keamanan, sesi login berakhir otomatis setelah 30 menit dan terkunci 15 menit bila salah sandi 5 kali.',
  },
  {
    id: 'done',
    badge: 'Selesai',
    title: 'Anda Siap Mengelola Website Sekolah!',
    description:
      'Setiap selesai mengubah data, tekan tombol Simpan lalu cek hasilnya lewat tombol "Lihat Website" di pojok kanan atas. Jika suatu saat lupa langkahnya, buka menu Buku Panduan Admin.',
    highlightHref: '/admin/panduan',
    icon: CheckCircle2,
    menuHighlights: [
      {
        name: 'Buka Buku Panduan Lengkap',
        purpose: 'Baca rincian langkah per menu, pencarian cepat, tanya jawab, atau cetak panduan ke PDF.',
        href: '/admin/panduan',
      },
    ],
  },
];

export const TOUR_HIDE_AUTO_KEY = 'admin_tour_hide_auto';
export const TOUR_SEEN_KEY = 'admin_tour_seen';
export const TOUR_JUST_LOGGED_IN_KEY = 'admin_just_logged_in';
export const OPEN_ADMIN_TOUR_EVENT = 'open-admin-tour';

interface AdminOnboardingTourProps {
  isOpen: boolean;
  stepIndex: number;
  adminName?: string;
  onStepChange: (nextIndex: number) => void;
  onClose: (dontShowAgain: boolean) => void;
}

export default function AdminOnboardingTour({
  isOpen,
  stepIndex,
  adminName,
  onStepChange,
  onClose,
}: AdminOnboardingTourProps) {
  const [dontShowAgain, setDontShowAgain] = useState(
    () =>
      typeof window !== 'undefined' &&
      localStorage.getItem(TOUR_HIDE_AUTO_KEY) === '1'
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose(dontShowAgain);
      } else if (e.key === 'ArrowRight' && stepIndex < ADMIN_TOUR_STEPS.length - 1) {
        onStepChange(stepIndex + 1);
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        onStepChange(stepIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, stepIndex, dontShowAgain, onStepChange, onClose]);

  if (!isOpen) return null;

  const totalSteps = ADMIN_TOUR_STEPS.length;
  const current = ADMIN_TOUR_STEPS[stepIndex] || ADMIN_TOUR_STEPS[0];
  const Icon = current.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Panduan Singkat Dashboard Admin"
      className="fixed inset-0 lg:left-64 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-[2px] print:hidden"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Progress bar top */}
        <div className="h-1.5 bg-slate-100 w-full">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                isLast
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                  Langkah {stepIndex + 1} dari {totalSteps}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {current.badge}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5 leading-snug">
                {isFirst && adminName ? `Halo, ${adminName}!` : current.title}
              </h2>
              {isFirst && adminName && (
                <p className="text-xs font-semibold text-blue-700 mt-0.5">
                  {current.title}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onClose(dontShowAgain)}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Tutup panduan"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            {current.description}
          </p>

          {(current.highlightGroup || current.highlightHref) && (
            <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 text-xs font-semibold text-amber-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>
                Menu terkait sedang disorot di sidebar sebelah kiri.
              </span>
            </div>
          )}

          {/* Menu list for this step */}
          <div className="space-y-2.5">
            {current.menuHighlights.map((m) => (
              <div
                key={m.name}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900">{m.name}</div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {m.purpose}
                  </p>
                </div>
                <Link
                  href={m.href}
                  onClick={() => onClose(dontShowAgain)}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-[11px] font-semibold text-blue-700 transition-colors"
                >
                  <span>Buka</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>

          {/* Optional Tip */}
          {current.tip && (
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 leading-relaxed">
              <strong className="font-bold">Tips: </strong>
              {current.tip}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 space-y-3">
          {/* Step dots + Don't show again */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5" aria-label="Pilih langkah">
              {ADMIN_TOUR_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onStepChange(idx)}
                  aria-label={`Langkah ${idx + 1}: ${s.badge}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === stepIndex
                      ? 'w-6 bg-blue-600'
                      : idx < stepIndex
                      ? 'w-2 bg-blue-300 hover:bg-blue-400'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-slate-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Jangan tampilkan otomatis saat login</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-2 pt-1">
            {isFirst ? (
              <button
                type="button"
                onClick={() => onClose(dontShowAgain)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
              >
                Lewati Tur
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onStepChange(stepIndex - 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
            )}

            <div className="flex items-center gap-2">
              {isLast ? (
                <>
                  <Link
                    href="/admin/panduan"
                    onClick={() => onClose(dontShowAgain)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Baca Buku Panduan</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onClose(dontShowAgain)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Selesai</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onStepChange(stepIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <span>Lanjut</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
