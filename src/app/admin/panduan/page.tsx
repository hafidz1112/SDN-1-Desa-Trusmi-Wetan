'use client';

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Search,
  Printer,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Building2,
  UserCheck,
  Target,
  Home,
  Clock,
  PhoneCall,
  GraduationCap,
  CalendarCheck,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Trophy,
  CalendarDays,
  Images,
  Users,
  Layers,
  Sparkles,
  School,
  KeyRound,
  History,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Upload,
  ShieldCheck,
  Compass,
  X,
  PlayCircle,
} from 'lucide-react';
import { OPEN_ADMIN_TOUR_EVENT } from '@/components/AdminOnboardingTour';

type CategoryId = 'profil' | 'spmb' | 'publikasi' | 'akademik' | 'sistem';
type MainTab = 'menu' | 'dasar' | 'faq';

interface GuideItem {
  id: string;
  title: string;
  href: string;
  category: CategoryId;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  targetPage: string;
  steps: string[];
  notes?: string[];
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const CATEGORY_GROUPS: { id: CategoryId; label: string }[] = [
  { id: 'profil', label: 'Profil Sekolah' },
  { id: 'spmb', label: 'Penerimaan Siswa (SPMB)' },
  { id: 'publikasi', label: 'Publikasi & Konten' },
  { id: 'akademik', label: 'Akademik & Fasilitas' },
  { id: 'sistem', label: 'Keamanan & Sistem' },
];

const QUICK_TASKS: { label: string; guideId: string }[] = [
  { label: 'Ganti Logo Sekolah', guideId: 'identitas' },
  { label: 'Ubah Banner Beranda', guideId: 'beranda' },
  { label: 'Tulis Berita Baru', guideId: 'berita' },
  { label: 'Buka / Tutup SPMB', guideId: 'spmb-pengaturan' },
  { label: 'Atur Guru & Wali Kelas', guideId: 'guru' },
];

const GUIDE_ITEMS: GuideItem[] = [
  // PROFIL SEKOLAH
  {
    id: 'identitas',
    title: 'Identitas Sekolah',
    href: '/admin/identitas',
    category: 'profil',
    icon: Building2,
    summary: 'Mengatur logo, nama sekolah, NPSN, akreditasi, alamat, dan Google Maps.',
    targetPage: 'Navbar, Footer, halaman Login, dan /identitas',
    steps: [
      'Buka menu Identitas Sekolah.',
      'Klik Unggah Logo Baru untuk mengganti logo (format PNG transparan disarankan, maksimal 5 MB).',
      'Isi Nama Sekolah (wajib), NPSN, Status, Akreditasi, Alamat, dan tautan Google Maps.',
      'Klik Simpan Perubahan di bagian bawah.',
    ],
    notes: [
      'Logo baru langsung tampil di navbar, footer, sidebar admin, dan halaman login.',
      'Gunakan tombol Kembalikan Default jika ingin memakai logo bawaan lagi.',
    ],
  },
  {
    id: 'profil',
    title: 'Profil & Sambutan',
    href: '/admin/profil',
    category: 'profil',
    icon: UserCheck,
    summary: 'Mengisi foto dan sambutan Kepala Sekolah, sejarah, visi, serta tujuan.',
    targetPage: 'Beranda (ringkasan sambutan) dan /profil',
    steps: [
      'Buka menu Profil & Sambutan.',
      'Unggah foto Kepala Sekolah lalu isi nama dan kata sambutannya.',
      'Unggah foto gedung sekolah dan tulis sejarah singkat sekolah.',
      'Lengkapi kolom Visi dan Tujuan Sekolah, lalu klik Simpan Profil.',
    ],
  },
  {
    id: 'misi',
    title: 'Poin Visi & Misi',
    href: '/admin/misi',
    category: 'profil',
    icon: Target,
    summary: 'Menambah, menyunting, dan mengurutkan daftar butir misi sekolah.',
    targetPage: 'Halaman /profil bagian Misi Sekolah',
    steps: [
      'Buka menu Poin Visi & Misi.',
      'Klik Tambah Misi untuk menambah butir baru, atau ikon pensil untuk mengubah.',
      'Tulis uraian misi, isi Nomor Urutan Tampil (1 tampil paling atas), dan pilih status Terbit.',
      'Klik Simpan Misi.',
    ],
  },
  {
    id: 'beranda',
    title: 'Pengaturan Beranda',
    href: '/admin/beranda',
    category: 'profil',
    icon: Home,
    summary: 'Mengatur banner geser (Hero Slider), 4 kartu keunggulan, dan statistik beranda.',
    targetPage: 'Halaman utama website (/)',
    steps: [
      'Pilih tab Slide 1, Slide 2, atau klik Tambah Slide pada bagian Carousel Banner Utama.',
      'Unggah gambar latar, lalu isi Badge, Judul Slide, Subjudul, dan teks dua tombol aksi.',
      'Gulir ke bagian Akademik & Keunggulan untuk mengubah foto samping dan 4 pilar keunggulan.',
      'Perbarui angka Statistik Ringkas (Siswa, Guru, Rombel, Prestasi), lalu klik Simpan Pengaturan Beranda.',
    ],
    notes: [
      'Minimal harus ada 1 slide banner yang tersimpan.',
    ],
  },
  {
    id: 'jam-operasional',
    title: 'Jam Operasional',
    href: '/admin/jam-operasional',
    category: 'profil',
    icon: Clock,
    summary: 'Mengatur jam buka, jam tutup, dan hari libur sekolah (Senin sampai Minggu).',
    targetPage: 'Halaman /hubungi-kami',
    steps: [
      'Buka menu Jam Operasional.',
      'Atur jam buka dan jam tutup setiap hari kerja dalam format 24 jam (WIB).',
      'Centang kotak Libur pada hari sekolah tutup (misalnya Minggu).',
      'Klik Simpan Jam Operasional.',
    ],
    notes: [
      'Jam tutup harus lebih lambat dari jam buka.',
    ],
  },
  {
    id: 'kontak',
    title: 'Kontak & Medsos',
    href: '/admin/kontak',
    category: 'profil',
    icon: PhoneCall,
    summary: 'Mengatur telepon TU, email resmi, WhatsApp layanan, Instagram, dan TikTok.',
    targetPage: 'Halaman /hubungi-kami dan tombol WhatsApp di /spmb',
    steps: [
      'Buka menu Kontak & Medsos.',
      'Isi Telepon Kantor TU dan Email Resmi Sekolah.',
      'Masukkan Nomor WhatsApp diawali 62 tanpa spasi atau tanda tambah (contoh: 6281234567890).',
      'Isi URL akun Instagram dan TikTok resmi, lalu klik Simpan Kontak.',
    ],
    notes: [
      'Gunakan nomor kantor TU atau admin sekolah. Jangan mencantumkan nomor pribadi Kepala Sekolah.',
    ],
  },

  // SPMB
  {
    id: 'spmb-pengaturan',
    title: 'Pengaturan Status SPMB',
    href: '/admin/spmb-pengaturan',
    category: 'spmb',
    icon: GraduationCap,
    summary: 'Membuka atau menutup pendaftaran SPMB dan mengisi informasi bantuan PIP/KIP.',
    targetPage: 'Banner SPMB di Beranda dan halaman /spmb',
    steps: [
      'Buka menu Pengaturan Status SPMB.',
      'Pilih Sedang Dibuka saat masa pendaftaran, atau Ditutup di luar periode pendaftaran.',
      'Perbarui Teks Pengantar SPMB dan Informasi Bantuan PIP/KIP.',
      'Klik Simpan Pengaturan SPMB.',
    ],
  },
  {
    id: 'spmb-jadwal',
    title: 'Jadwal Pelaksanaan SPMB',
    href: '/admin/spmb-jadwal',
    category: 'spmb',
    icon: CalendarCheck,
    summary: 'Mengatur tanggal tahap Pendaftaran Berkas dan tahap Daftar Ulang.',
    targetPage: 'Halaman /spmb bagian Jadwal Pelaksanaan',
    steps: [
      'Buka menu Jadwal Pelaksanaan SPMB lalu klik Tambah Jadwal.',
      'Pilih Tahap SPMB (Pendaftaran atau Daftar Ulang).',
      'Pilih Tanggal Mulai (wajib) dan Tanggal Selesai (opsional).',
      'Isi keterangan tempat dan jam pelayanan, pilih status Terbit, lalu klik Simpan Jadwal.',
    ],
    notes: [
      'Tanggal selesai tidak boleh sebelum tanggal mulai.',
    ],
  },
  {
    id: 'spmb-persyaratan',
    title: 'Persyaratan Pendaftaran',
    href: '/admin/spmb-persyaratan',
    category: 'spmb',
    icon: ClipboardList,
    summary: 'Mengelola daftar berkas yang harus disiapkan calon wali murid.',
    targetPage: 'Halaman /spmb bagian Persyaratan Dokumen',
    steps: [
      'Buka menu Persyaratan Pendaftaran lalu klik Tambah Dokumen.',
      'Isi Nama Dokumen (misalnya Akta Kelahiran atau Kartu Keluarga).',
      'Atur Nomor Urutan Tampil dan rincian fotokopi pada kolom Keterangan.',
      'Pilih status Terbit lalu klik Simpan Dokumen.',
    ],
  },
  {
    id: 'pamflet',
    title: 'Pamflet & Brosur SPMB',
    href: '/admin/pamflet',
    category: 'spmb',
    icon: FileSpreadsheet,
    summary: 'Mengunggah file brosur SPMB (PDF/gambar) agar bisa diunduh pengunjung.',
    targetPage: 'Kolom Unduh Pamflet di halaman /spmb',
    steps: [
      'Buka menu Pamflet & Brosur SPMB lalu klik Unggah Pamflet Baru.',
      'Isi Judul Dokumen dan Tahun Terbit.',
      'Klik Pilih Berkas Pamflet lalu pilih file PDF, JPG, atau PNG (maksimal 10 MB).',
      'Setelah nama file muncul, klik Simpan Pamflet.',
    ],
    notes: [
      'Untuk mengganti edisi lama, hapus pamflet lama dengan ikon tempat sampah lalu unggah file baru.',
    ],
  },

  // PUBLIKASI
  {
    id: 'berita',
    title: 'Berita & Pengumuman',
    href: '/admin/berita',
    category: 'publikasi',
    icon: FileText,
    summary: 'Menulis, menyunting, dan menerbitkan warta sekolah serta edaran orang tua.',
    targetPage: 'Beranda (3 terbaru) dan halaman /berita',
    steps: [
      'Buka menu Berita & Pengumuman lalu klik Tulis Berita Baru.',
      'Isi Judul Berita (wajib) dan pilih Tanggal Terbit.',
      'Pilih status Terbit agar langsung muncul di website, atau Draf untuk disimpan dulu.',
      'Unggah Foto Berita (opsional), tulis Isi Berita Lengkap, lalu klik Simpan Berita.',
    ],
    notes: [
      'Tautan URL berita dibuat otomatis dari judul.',
    ],
  },
  {
    id: 'prestasi',
    title: 'Prestasi Siswa',
    href: '/admin/prestasi',
    category: 'publikasi',
    icon: Trophy,
    summary: 'Mencatat capaian lomba siswa beserta tingkat kejuaraan dan foto piagam.',
    targetPage: 'Beranda (4 terbaru) dan halaman /prestasi',
    steps: [
      'Buka menu Prestasi Siswa lalu klik Tambah Prestasi.',
      'Isi Nama Prestasi (wajib), Nama Peraih, Tingkat Kejuaraan, dan Tahun.',
      'Unggah foto piala atau piagam jika ada.',
      'Pastikan status Terbit lalu klik Simpan Prestasi.',
    ],
  },
  {
    id: 'kegiatan',
    title: 'Kegiatan Sekolah',
    href: '/admin/kegiatan',
    category: 'publikasi',
    icon: CalendarDays,
    summary: 'Mengelola agenda kegiatan khusus dan kegiatan pembiasaan rutin sekolah.',
    targetPage: 'Beranda (kegiatan rutin) dan halaman /kegiatan',
    steps: [
      'Buka menu Kegiatan Sekolah lalu klik Tambah Kegiatan.',
      'Isi Judul Kegiatan dan Tanggal Pelaksanaan.',
      'Centang Tandai Sebagai Kegiatan Rutin bila kegiatan berlangsung berkala (misal Salat Duha atau Senam Sabtu).',
      'Unggah foto dokumentasi (opsional), tulis deskripsi, lalu klik Simpan Kegiatan.',
    ],
    notes: [
      'Hanya kegiatan yang dicentang Rutin yang muncul di bagian Aktivitas Rutin halaman Beranda.',
    ],
  },
  {
    id: 'galeri',
    title: 'Galeri Foto',
    href: '/admin/galeri',
    category: 'publikasi',
    icon: Images,
    summary: 'Membuat album dan mengunggah foto dokumentasi kegiatan sekolah.',
    targetPage: 'Halaman /galeri',
    steps: [
      'Jika butuh kategori album baru, klik Buat Album terlebih dahulu.',
      'Klik Unggah Foto lalu pilih berkas gambar dari komputer (wajib diisi, maksimal 5 MB).',
      'Pilih Album tujuan dan tulis Keterangan Foto singkat.',
      'Klik Simpan ke Galeri.',
    ],
    notes: [
      'Untuk menghapus foto, arahkan kursor ke foto di grid lalu klik ikon tempat sampah merah.',
    ],
  },

  // AKADEMIK & FASILITAS
  {
    id: 'guru',
    title: 'Guru & Tenaga Pendidik',
    href: '/admin/guru',
    category: 'akademik',
    icon: Users,
    summary: 'Mengelola data Kepala Sekolah, dewan guru, dan staf tata usaha/operator.',
    targetPage: 'Halaman /kelas-guru dan pilihan Wali Kelas',
    steps: [
      'Buka menu Guru & Tenaga Pendidik lalu klik Tambah Guru / Staf.',
      'Isi Nama Lengkap & Gelar (wajib) serta Jabatan (wajib).',
      'Isi Mata Pelajaran jika ada, atur Urutan Tampil, dan unggah foto profil (opsional).',
      'Klik Simpan Data.',
    ],
    notes: [
      'Isi data guru dulu sebelum mengisi Kelas & Rombel agar nama guru muncul di daftar Wali Kelas.',
    ],
  },
  {
    id: 'kelas',
    title: 'Kelas & Rombel',
    href: '/admin/kelas',
    category: 'akademik',
    icon: Layers,
    summary: 'Mengatur daftar rombel kelas 1 sampai 6, wali kelas, dan jumlah siswa.',
    targetPage: 'Halaman /kelas-guru bagian Daftar Rombel',
    steps: [
      'Buka menu Kelas & Rombel lalu klik Tambah Rombel.',
      'Isi Nama Rombel (contoh: Kelas 1A) dan pilih Wali Kelas dari daftar guru.',
      'Masukkan Jumlah Siswa (angka saja) dan Nomor Urut Tampil.',
      'Klik Simpan Rombel.',
    ],
    notes: [
      'Total siswa dihitung otomatis dari penjumlahan semua rombel. Website tidak menyimpan data pribadi siswa.',
    ],
  },
  {
    id: 'ekstrakurikuler',
    title: 'Ekstrakurikuler',
    href: '/admin/ekstrakurikuler',
    category: 'akademik',
    icon: Sparkles,
    summary: 'Mengelola daftar kegiatan ekskul beserta pembina dan jadwal latihan.',
    targetPage: 'Halaman /ekstrakurikuler',
    steps: [
      'Buka menu Ekstrakurikuler lalu klik Tambah Ekskul.',
      'Isi Nama Ekstrakurikuler (wajib), Nama Pembina, dan Jadwal Latihan.',
      'Unggah foto kegiatan (opsional), isi deskripsi singkat, lalu klik Simpan Ekskul.',
    ],
  },
  {
    id: 'fasilitas',
    title: 'Sarana & Prasarana',
    href: '/admin/fasilitas',
    category: 'akademik',
    icon: School,
    summary: 'Mengelola inventaris ruang kelas, perpustakaan, laboratorium, dan UKS.',
    targetPage: 'Halaman /sarana-prasarana',
    steps: [
      'Buka menu Sarana & Prasarana lalu klik Tambah Fasilitas.',
      'Isi Nama Sarana/Prasarana (wajib), Jumlah Unit/Ruang, dan Kondisi (misal Baik).',
      'Unggah foto fasilitas (opsional), isi deskripsi, lalu klik Simpan Fasilitas.',
    ],
  },

  // SISTEM
  {
    id: 'kata-sandi',
    title: 'Ubah Kata Sandi',
    href: '/admin/kata-sandi',
    category: 'sistem',
    icon: KeyRound,
    summary: 'Mengganti kata sandi akun Super Admin secara berkala.',
    targetPage: 'Halaman login /admin/login',
    steps: [
      'Buka menu Ubah Kata Sandi.',
      'Masukkan Kata Sandi Lama.',
      'Isi Kata Sandi Baru minimal 8 karakter (gabungan huruf dan angka), lalu ketik ulang di kolom Konfirmasi.',
      'Klik Simpan Kata Sandi.',
    ],
    notes: [
      'Hindari karakter tanda kutip tunggal (\'), tanda pagar (#), atau dua strip beruntun (--) pada kata sandi.',
    ],
  },
  {
    id: 'audit-logs',
    title: 'Catatan Aktivitas',
    href: '/admin/audit-logs',
    category: 'sistem',
    icon: History,
    summary: 'Memantau riwayat login serta perubahan data di seluruh modul.',
    targetPage: 'Internal Super Admin',
    steps: [
      'Buka menu Catatan Aktivitas.',
      'Pilih modul tertentu pada menu saringan di bagian atas jika ingin melihat riwayat spesifik.',
      'Periksa kolom Waktu, Pengguna, Aksi (tambah/ubah/hapus), dan Ringkasan.',
    ],
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-not-showing',
    question: 'Data sudah disimpan, kenapa belum muncul di halaman publik?',
    answer:
      'Pastikan Anda sudah menekan tombol Simpan sampai muncul pesan berhasil berwarna hijau, dan Status Publikasi dipilih "Terbit" (bukan "Draf"). Lalu muat ulang (refresh) halaman website publik.',
  },
  {
    id: 'faq-draft',
    question: 'Apa bedanya status "Terbit" dan "Draf"?',
    answer:
      '"Terbit" berarti langsung tampil ke semua pengunjung website. "Draf" berarti hanya tersimpan di dashboard admin dan tidak terlihat pengunjung.',
  },
  {
    id: 'faq-locked',
    question: 'Kenapa akun terkunci saat login?',
    answer:
      'Demi keamanan, akun dan IP otomatis dikunci 15 menit setelah 5 kali salah memasukkan nama pengguna atau kata sandi. Tunggu 15 menit lalu coba login kembali.',
  },
  {
    id: 'faq-logout',
    question: 'Kenapa saya keluar sendiri dan diminta login ulang?',
    answer:
      'Sesi login admin otomatis berakhir setelah 30 menit untuk melindungi data sekolah. Silakan masuk kembali di halaman login.',
  },
  {
    id: 'faq-upload',
    question: 'Kenapa foto gagal diunggah?',
    answer:
      'Cek ukuran dan format file: foto maksimal 5 MB (JPG, PNG, WEBP). Khusus Pamflet SPMB maksimal 10 MB (PDF, JPG, PNG).',
  },
  {
    id: 'faq-wali-kelas',
    question: 'Kenapa nama guru tidak muncul di pilihan Wali Kelas?',
    answer:
      'Daftar Wali Kelas diambil dari menu Guru & Tenaga Pendidik. Tambahkan data guru terlebih dahulu di sana, baru atur di menu Kelas & Rombel.',
  },
  {
    id: 'faq-delete',
    question: 'Apakah data yang sudah dihapus bisa dikembalikan?',
    answer:
      'Tidak bisa, penghapusan bersifat permanen. Jika hanya ingin menyembunyikan sementara, ubah statusnya menjadi "Draf".',
  },
];

export default function AdminPanduanPage() {
  const [activeTab, setActiveTab] = useState<MainTab>('menu');
  const [selectedGuideId, setSelectedGuideId] = useState<string>('identitas');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const detailRef = useRef<HTMLDivElement>(null);

  const selectedIndex = GUIDE_ITEMS.findIndex((g) => g.id === selectedGuideId);
  const selectedGuide = GUIDE_ITEMS[selectedIndex] || GUIDE_ITEMS[0];
  const prevGuide = selectedIndex > 0 ? GUIDE_ITEMS[selectedIndex - 1] : null;
  const nextGuide = selectedIndex < GUIDE_ITEMS.length - 1 ? GUIDE_ITEMS[selectedIndex + 1] : null;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { guides: [] as GuideItem[], faqs: [] as FaqItem[] };

    const guides = GUIDE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.targetPage.toLowerCase().includes(q) ||
        item.steps.some((s) => s.toLowerCase().includes(q)) ||
        (item.notes && item.notes.some((n) => n.toLowerCase().includes(q)))
    );

    const faqs = FAQ_ITEMS.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );

    return { guides, faqs };
  }, [searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  const handleSelectGuide = (id: string, scrollOnMobile = false) => {
    setSelectedGuideId(id);
    setActiveTab('menu');
    setSearchQuery('');
    if (scrollOnMobile && typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleSelectFaq = (id: string) => {
    setOpenFaqId(id);
    setActiveTab('faq');
    setSearchQuery('');
  };

  const SelectedIcon = selectedGuide.icon;
  const activeCategoryLabel =
    CATEGORY_GROUPS.find((c) => c.id === selectedGuide.category)?.label || '';

  return (
    <div className="space-y-6 pb-10">
      {/* INTERACTIVE VIEW (hidden on print) */}
      <div className="space-y-6 print:hidden">
        {/* Clean Hero + Search */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Buku Panduan Admin</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Mau mengelola bagian apa hari ini?
              </h1>
              <p className="text-sm text-slate-500">
                Pilih topik di bawah atau ketik yang Anda cari. Panduan ditampilkan satu per satu agar mudah diikuti.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_ADMIN_TOUR_EVENT))}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Tur Interaktif</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / Simpan PDF</span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari panduan... contoh: ganti logo, tulis berita, buka SPMB, lupa urutan, foto gagal"
              className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                aria-label="Hapus pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Task Shortcuts */}
          {!isSearching && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-xs font-medium text-slate-400 mr-1">Sering dicari:</span>
              {QUICK_TASKS.map((task) => (
                <button
                  key={task.guideId}
                  type="button"
                  onClick={() => handleSelectGuide(task.guideId, true)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer"
                >
                  {task.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* SEARCH RESULTS OVERLAY */}
        {isSearching ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900">
                Hasil pencarian untuk &ldquo;{searchQuery}&rdquo; (
                {searchResults.guides.length + searchResults.faqs.length} ditemukan)
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Kembali ke Panduan
              </button>
            </div>

            {searchResults.guides.length === 0 && searchResults.faqs.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Tidak ditemukan panduan yang cocok. Coba kata kunci lebih singkat seperti &ldquo;logo&rdquo;, &ldquo;berita&rdquo;, &ldquo;foto&rdquo;, atau &ldquo;SPMB&rdquo;.
              </div>
            ) : (
              <div className="space-y-5">
                {searchResults.guides.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Panduan Menu
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {searchResults.guides.map((g) => {
                        const Icon = g.icon;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => handleSelectGuide(g.id, true)}
                            className="p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-left flex items-start gap-3 transition-all cursor-pointer"
                          >
                            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-slate-900">{g.title}</div>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{g.summary}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {searchResults.faqs.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Tanya Jawab
                    </span>
                    <div className="space-y-2">
                      {searchResults.faqs.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => handleSelectFaq(f.id)}
                          className="w-full p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-left transition-all cursor-pointer"
                        >
                          <div className="text-sm font-bold text-slate-900">{f.question}</div>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">{f.answer}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 3 Simple Main Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'menu'
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Panduan per Menu</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('dasar')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'dasar'
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>Mulai Cepat &amp; Aturan Dasar</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('faq')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'faq'
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Tanya Jawab ({FAQ_ITEMS.length})</span>
              </button>
            </div>

            {/* TAB 1: PANDUAN PER MENU (Master-Detail 2 Columns) */}
            {activeTab === 'menu' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Compact Topic Index */}
                <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                  {CATEGORY_GROUPS.map((group) => {
                    const items = GUIDE_ITEMS.filter((g) => g.category === group.id);
                    return (
                      <div key={group.id} className="space-y-1">
                        <div className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {group.label}
                        </div>
                        <ul className="space-y-0.5">
                          {items.map((item) => {
                            const Icon = item.icon;
                            const isSelected = item.id === selectedGuide.id;
                            return (
                              <li key={item.id}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectGuide(item.id, true)}
                                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-blue-50 text-blue-800 font-bold'
                                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                  }`}
                                >
                                  <Icon
                                    className={`w-4 h-4 shrink-0 ${
                                      isSelected ? 'text-blue-700' : 'text-slate-400'
                                    }`}
                                  />
                                  <span className="truncate">{item.title}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </aside>

                {/* Right Column: Clean Focused Reading Panel */}
                <article
                  ref={detailRef}
                  className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-20"
                >
                  {/* Topic Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                        <SelectedIcon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                          {activeCategoryLabel}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                          {selectedGuide.title}
                        </h2>
                        <p className="text-sm text-slate-500 leading-relaxed">
                          {selectedGuide.summary}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={selectedGuide.href}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors shrink-0"
                    >
                      <span>Buka Menu Ini</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Where it appears */}
                  <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-600">
                    <span className="font-bold text-slate-800">Tampil di halaman: </span>
                    <span>{selectedGuide.targetPage}</span>
                  </div>

                  {/* Step by step */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Cara Mengelola
                    </h3>
                    <ol className="space-y-3">
                      {selectedGuide.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80"
                        >
                          <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-slate-700 leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Important notes */}
                  {selectedGuide.notes && selectedGuide.notes.length > 0 && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/90 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Perlu Diperhatikan</span>
                      </div>
                      <ul className="text-xs sm:text-sm text-amber-950/90 space-y-1.5 list-disc pl-5 leading-relaxed">
                        {selectedGuide.notes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Book-style Prev / Next navigation */}
                  <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                    {prevGuide ? (
                      <button
                        type="button"
                        onClick={() => handleSelectGuide(prevGuide.id)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer max-w-[48%]"
                      >
                        <ChevronLeft className="w-4 h-4 shrink-0 text-slate-400" />
                        <span className="truncate">{prevGuide.title}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {nextGuide ? (
                      <button
                        type="button"
                        onClick={() => handleSelectGuide(nextGuide.id)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer max-w-[48%]"
                      >
                        <span className="truncate">{nextGuide.title}</span>
                        <ChevronRight className="w-4 h-4 shrink-0 text-slate-400" />
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                </article>
              </div>
            )}

            {/* TAB 2: MULAI CEPAT & ATURAN DASAR */}
            {activeTab === 'dasar' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      4 Langkah Awal Mengelola Website
                    </h2>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Ikuti urutan ini saat pertama kali menyiapkan atau memperbarui konten sekolah.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        num: '1',
                        title: 'Isi Data Pokok',
                        desc: 'Lengkapi Identitas Sekolah (logo & NPSN), Profil Kepala Sekolah, Kontak, dan Jam Operasional.',
                        href: '/admin/identitas',
                        cta: 'Ke Identitas',
                      },
                      {
                        num: '2',
                        title: 'Input Guru lalu Rombel',
                        desc: 'Tambahkan daftar Guru lebih dulu agar nama wali kelas langsung muncul saat mengisi Kelas & Rombel.',
                        href: '/admin/guru',
                        cta: 'Ke Data Guru',
                      },
                      {
                        num: '3',
                        title: 'Terbitkan Konten',
                        desc: 'Unggah Berita, Prestasi, Kegiatan, dan Galeri. Pilih status "Terbit" agar pengunjung bisa melihatnya.',
                        href: '/admin/berita',
                        cta: 'Ke Berita',
                      },
                      {
                        num: '4',
                        title: 'Cek Website & Keluar',
                        desc: 'Klik "Lihat Website" di pojok kanan atas untuk mengecek hasil, lalu klik Keluar bila selesai.',
                        href: '/',
                        cta: 'Lihat Website',
                        external: true,
                      },
                    ].map((s) => (
                      <div
                        key={s.num}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <span className="w-8 h-8 rounded-xl bg-blue-700 text-white font-bold text-sm flex items-center justify-center">
                            {s.num}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                        </div>
                        <Link
                          href={s.href}
                          target={s.external ? '_blank' : undefined}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                        >
                          <span>{s.cta}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3 Clear Rule Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                      <Upload className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Batas Unggah Berkas</h3>
                    <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4 leading-relaxed">
                      <li>
                        <strong>Foto:</strong> JPG, PNG, WEBP maksimal <strong>5 MB</strong>.
                      </li>
                      <li>
                        <strong>Pamflet SPMB:</strong> PDF, JPG, PNG maksimal <strong>10 MB</strong>.
                      </li>
                      <li>Foto otomatis dikompresi sistem agar website tetap ringan.</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Arti Terbit &amp; Draf</h3>
                    <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4 leading-relaxed">
                      <li>
                        <strong>Terbit:</strong> Langsung tampil di halaman publik.
                      </li>
                      <li>
                        <strong>Draf:</strong> Tersimpan di admin saja, belum tampil di publik.
                      </li>
                      <li>
                        <strong>Nomor Urut:</strong> Angka kecil (1, 2, 3) tampil paling awal.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Keamanan &amp; Privasi</h3>
                    <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4 leading-relaxed">
                      <li>Sesi login otomatis berakhir setelah <strong>30 menit</strong>.</li>
                      <li>Salah login <strong>5 kali</strong> mengunci akun selama <strong>15 menit</strong>.</li>
                      <li>Jangan memasukkan nomor pribadi Kepala Sekolah atau data pribadi siswa.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: TANYA JAWAB (Clean single-open accordion) */}
            {activeTab === 'faq' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-blue-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* PRINT-ONLY COMPLETE MANUAL (renders cleanly when admin clicks Cetak / Simpan PDF) */}
      <div className="hidden print:block space-y-6 text-slate-900">
        <div className="border-b-2 border-slate-900 pb-4">
          <h1 className="text-2xl font-bold">Buku Panduan Admin CMS SDN 1 Trusmi Wetan</h1>
          <p className="text-sm text-slate-600 mt-1">
            Panduan lengkap pengelolaan konten website resmi sekolah.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold">Aturan Dasar Pengelolaan</h2>
          <ul className="text-xs list-disc pl-5 space-y-1">
            <li>Foto konten: format JPG, PNG, atau WEBP maksimal 5 MB. Pamflet SPMB: PDF, JPG, atau PNG maksimal 10 MB.</li>
            <li>Status Terbit tampil ke publik; status Draf hanya tersimpan di admin.</li>
            <li>Sesi login otomatis berakhir dalam 30 menit; 5 kali gagal login mengunci akses selama 15 menit.</li>
            <li>Isi data Guru &amp; Tenaga Pendidik lebih dulu sebelum mengatur Wali Kelas di menu Kelas &amp; Rombel.</li>
          </ul>
        </div>

        {CATEGORY_GROUPS.map((group) => (
          <div key={group.id} className="space-y-3">
            <h2 className="text-base font-bold border-b border-slate-300 pb-1 uppercase tracking-wide">
              {group.label}
            </h2>
            {GUIDE_ITEMS.filter((g) => g.category === group.id).map((item) => (
              <div key={item.id} className="break-inside-avoid space-y-1 pb-2">
                <h3 className="text-sm font-bold">{item.title}</h3>
                <p className="text-xs text-slate-600">
                  {item.summary} (Tampil di: {item.targetPage})
                </p>
                <ol className="text-xs list-decimal pl-5 space-y-0.5">
                  {item.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                {item.notes && item.notes.length > 0 && (
                  <p className="text-xs italic text-slate-700">
                    Catatan: {item.notes.join(' ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        ))}

        <div className="space-y-2 break-inside-avoid">
          <h2 className="text-base font-bold border-b border-slate-300 pb-1 uppercase tracking-wide">
            Tanya Jawab &amp; Kendala Umum
          </h2>
          {FAQ_ITEMS.map((faq) => (
            <div key={faq.id} className="pb-1">
              <p className="text-xs font-bold">{faq.question}</p>
              <p className="text-xs text-slate-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
