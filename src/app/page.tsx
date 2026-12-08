import React from 'react';
import Link from 'next/link';
import {
  Users,
  Trophy,
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Monitor,
  ShieldCheck,
  School,
  Calendar,
} from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import HeroSlider from '@/components/HeroSlider';
import { query, queryOne } from '@/lib/db';
import { formatTanggalIndonesia } from '@/lib/format';

export const dynamic = 'force-dynamic';

async function getHomeData() {
  const [
    beranda,
    heroSlides,
    identity,
    profile,
    spmb,
    facilities,
    news,
    achievements,
    activitiesRutin,
  ] = await Promise.all([
    queryOne(`
      SELECT s.*,
        m.file_path as hero_media_url,
        m2.file_path as academic_media_url
      FROM site_settings s
      LEFT JOIN media m ON s.hero_media_id = m.id
      LEFT JOIN media m2 ON s.academic_media_id = m2.id
      LIMIT 1
    `),
    query(`
      SELECT s.*, m.file_path as bg_image
      FROM hero_slides s
      LEFT JOIN media m ON s.media_id = m.id
      WHERE s.status = 'terbit'
      ORDER BY s.urutan ASC, s.id ASC
    `),
    queryOne('SELECT * FROM school_identity LIMIT 1'),
    queryOne(`
      SELECT p.*, m.file_path as foto_kepsek_url
      FROM school_profile p
      LEFT JOIN media m ON p.foto_kepsek_media_id = m.id
      LIMIT 1
    `),
    queryOne('SELECT * FROM spmb_settings LIMIT 1'),
    query(`
      SELECT f.*, m.file_path as foto_url
      FROM facilities f
      LEFT JOIN media m ON f.media_id = m.id
      WHERE f.status = 'terbit'
      ORDER BY f.id ASC
      LIMIT 4
    `),
    query(`
      SELECT n.*, m.file_path as foto_url
      FROM news n
      LEFT JOIN media m ON n.media_id = m.id
      WHERE n.status = 'terbit'
      ORDER BY n.tanggal DESC, n.id DESC
      LIMIT 3
    `),
    query(`
      SELECT a.*, m.file_path as foto_url
      FROM achievements a
      LEFT JOIN media m ON a.media_id = m.id
      WHERE a.status = 'terbit'
      ORDER BY a.tahun DESC, a.id DESC
      LIMIT 4
    `),
    query(`
      SELECT act.*, m.file_path as foto_url
      FROM activities act
      LEFT JOIN media m ON act.media_id = m.id
      WHERE act.status = 'terbit' AND act.is_rutin = 1
      ORDER BY act.id ASC
      LIMIT 4
    `),
  ]);

  return {
    beranda,
    heroSlides: (heroSlides || []).map((s: Record<string, unknown>) => ({
      id: Number(s.id),
      badge: s.badge ? String(s.badge) : null,
      title: String(s.title || ''),
      subtitle: s.subtitle ? String(s.subtitle) : null,
      primary_btn_text: s.primary_btn_text ? String(s.primary_btn_text) : 'Informasi SPMB',
      primary_btn_href: s.primary_btn_href ? String(s.primary_btn_href) : '/spmb',
      secondary_btn_text: s.secondary_btn_text ? String(s.secondary_btn_text) : 'Profil Sekolah',
      secondary_btn_href: s.secondary_btn_href ? String(s.secondary_btn_href) : '/profil',
      media_id: s.media_id ? Number(s.media_id) : null,
      bg_image: s.bg_image ? String(s.bg_image) : null,
      urutan: Number(s.urutan || 0),
      status: String(s.status || 'terbit'),
    })),
    identity,
    profile,
    spmb,
    facilities,
    news,
    achievements,
    activitiesRutin,
  };
}

export default async function HomePage() {
  const {
    beranda,
    heroSlides,
    identity,
    profile,
    spmb,
    facilities,
    news,
    achievements,
    activitiesRutin,
  } = await getHomeData();

  const namaSekolah = identity?.nama_sekolah || 'SDN 1 Trusmi Wetan';

  let academicFeatures = [
    {
      title: 'Kurikulum Merdeka',
      desc: 'Pembelajaran aktif dan projek P5 yang menyesuaikan kebutuhan serta minat siswa.',
    },
    {
      title: 'Guru Berpengalaman',
      desc: 'Pendidik membimbing perkembangan akademik, keterampilan, dan sikap siswa setiap hari.',
    },
    {
      title: 'Pembiasaan Ibadah',
      desc: 'Salat Duha berjamaah, tadarus Al-Qur’an, dan pembiasaan sopan santun di lingkungan sekolah.',
    },
    {
      title: 'Pembinaan Lomba',
      desc: 'Latihan rutin untuk olimpiade, olahraga karate dan tenis meja, drumband, serta seni tari.',
    },
  ];

  if (beranda?.academic_features) {
    try {
      const parsed =
        typeof beranda.academic_features === 'string'
          ? JSON.parse(beranda.academic_features)
          : beranda.academic_features;
      if (Array.isArray(parsed) && parsed.length > 0) {
        academicFeatures = parsed;
      }
    } catch {
      // Keep defaults on malformed JSON
    }
  }

  const sambutanPreview = profile?.sambutan
    ? profile.sambutan.length > 320
      ? `${profile.sambutan.slice(0, 320).trim()}...`
      : profile.sambutan
    : beranda?.intro_text ||
      `${namaSekolah} menyelenggarakan pendidikan dasar yang terarah, nyaman, dan ramah anak di Kecamatan Plered, Kabupaten Cirebon.`;

  return (
    <div className="pb-16 sm:pb-20">
      {/* 1. Hero Slider */}
      <HeroSlider
        heroTitle={beranda?.hero_title}
        heroSubtitle={beranda?.hero_subtitle}
        heroMediaUrl={beranda?.hero_media_url}
        slides={heroSlides}
      />

      {/* 2. Ringkasan 4 Pilar Sekolah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:-mt-10 relative z-30">
        <div className="bg-white rounded-2xl shadow-md shadow-slate-900/5 border border-slate-200/90 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x divide-slate-100">
          {[
            {
              icon: School,
              title: '12 Ruang Kelas',
              desc: 'Belajar nyaman kelas 1 sampai 6',
            },
            {
              icon: Users,
              title: 'Dewan Guru',
              desc: 'Pendidik berpengalaman & ramah',
            },
            {
              icon: ShieldCheck,
              title: 'Sekolah Ramah Anak',
              desc: 'Lingkungan belajar aman & bersih',
            },
            {
              icon: Monitor,
              title: 'Literasi Digital',
              desc: 'Didukung perangkat Chromebook',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="flex items-center gap-3.5 lg:px-5 first:lg:pl-2 last:lg:pr-2">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-slate-900 leading-snug">{feat.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="space-y-14 sm:space-y-20 mt-12 sm:mt-16">
        {/* 3. Sambutan & Statistik Singkat */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={profile?.foto_kepsek_url}
                  alt={profile?.nama_kepala_sekolah || namaSekolah}
                  fill
                  className="object-cover"
                  priority
                />
                {profile?.nama_kepala_sekolah && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent p-4 sm:p-5">
                    <span className="block text-sm font-bold text-white">
                      {profile.nama_kepala_sekolah}
                    </span>
                    <span className="block text-xs text-blue-100">
                      Kepala Sekolah {namaSekolah}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                  Tentang Sekolah
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {namaSekolah}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {sambutanPreview}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200">
                <div>
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#0f3b7a]">
                    Akreditasi {identity?.akreditasi || 'A'}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">BAN-S/M</span>
                </div>
                {beranda?.stat_siswa ? (
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-[#0f3b7a]">
                      {beranda.stat_siswa}
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">Peserta Didik</span>
                  </div>
                ) : null}
                <div>
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#0f3b7a]">
                    {beranda?.stat_rombel || 12}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">Rombel (Kelas 1-6)</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#0f3b7a]">
                    {beranda?.stat_prestasi || 20}+
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">Prestasi Siswa</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/profil"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-semibold text-sm transition-colors"
                >
                  <span>Baca Profil Lengkap</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/identitas"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm transition-colors"
                >
                  <span>Identitas Sekolah</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Program Belajar & Akademik */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
              {beranda?.academic_badge || 'Program Belajar'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {beranda?.academic_title || 'Pembelajaran dan Pembinaan Karakter'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {academicFeatures.map((feat, idx) => {
                const icons = [BookOpen, Users, HeartHandshake, Trophy];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1d4ed8] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{feat.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex flex-col justify-end">
                <ImageWithFallback
                  src={beranda?.academic_media_url || news[0]?.foto_url || null}
                  alt={`Kegiatan belajar ${namaSekolah}`}
                  fill
                  className="object-cover"
                />
                <div className="relative z-10 m-4 p-4 rounded-xl bg-[#0f3b7a]/95 text-white shadow-md">
                  <span className="block text-sm font-bold">
                    {beranda?.academic_card_title || 'Pembinaan Karakter Siswa'}
                  </span>
                  <span className="block text-xs text-amber-300 mt-1">
                    {beranda?.academic_card_subtitle || 'Religi, Prestasi, dan Budi Pekerti'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Sarana & Prasarana (dari Database) */}
        {facilities.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
                  Fasilitas Sekolah
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Sarana &amp; Prasarana
                </h2>
              </div>
              <Link
                href="/sarana-prasarana"
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
              >
                <span>Lihat semua sarana</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {facilities.map((fac) => (
                <div
                  key={fac.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={fac.foto_url}
                      alt={fac.nama}
                      fill
                      className="object-cover"
                    />
                    {fac.jumlah ? (
                      <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0f3b7a] shadow-xs">
                        {fac.jumlah} Unit
                      </span>
                    ) : null}
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{fac.nama}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {fac.deskripsi || 'Fasilitas penunjang kegiatan belajar di sekolah.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Aktivitas Rutin */}
        {activitiesRutin.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
                  Pembiasaan Siswa
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Kegiatan Rutin Sekolah
                </h2>
              </div>
              <Link
                href="/kegiatan"
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
              >
                <span>Lihat semua kegiatan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {activitiesRutin.map((act) => (
                <article
                  key={act.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={act.foto_url}
                      alt={act.judul}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#0f3b7a] text-white text-xs font-semibold px-2.5 py-0.5 rounded-lg">
                      Rutin
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                        {act.judul}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {act.deskripsi || 'Kegiatan pembiasaan positif di sekolah.'}
                      </p>
                    </div>
                    <Link
                      href={`/kegiatan/${act.slug}`}
                      className="pt-3 border-t border-slate-100 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900 inline-flex items-center justify-between"
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 7. Prestasi Siswa */}
        {achievements.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
                  Capaian Siswa
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Prestasi Sekolah
                </h2>
              </div>
              <Link
                href="/prestasi"
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
              >
                <span>Lihat semua prestasi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {achievements.map((ach) => (
                <article
                  key={ach.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={ach.foto_url}
                      alt={ach.nama_prestasi}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-lg text-xs font-bold">
                      {ach.tingkat || 'Sekolah'}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-slate-400 block mb-1">
                        Tahun {ach.tahun || '-'}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                        {ach.nama_prestasi}
                      </h3>
                      {ach.peraih && (
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-1">
                          Peraih: <span className="font-semibold text-slate-700">{ach.peraih}</span>
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/prestasi/${ach.id}`}
                      className="pt-3 border-t border-slate-100 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900 inline-flex items-center justify-between"
                    >
                      <span>Lihat rincian</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 8. Banner Informasi SPMB */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0f3b7a] rounded-2xl p-6 sm:p-10 lg:p-12 text-white shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 border border-white/20 text-amber-300 font-semibold text-xs rounded-full">
                <span
                  className={`w-2 h-2 rounded-full ${
                    spmb?.status_pendaftaran === 'dibuka' ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span>
                  Status SPMB:{' '}
                  {spmb?.status_pendaftaran === 'dibuka'
                    ? 'Pendaftaran Dibuka'
                    : 'Pendaftaran Ditutup'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Penerimaan Murid Baru (SPMB)
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
                {spmb?.teks_pengantar ||
                  'Pendaftaran dilakukan langsung di sekolah tanpa biaya pendaftaran. Sekolah juga mendampingi pengajuan bantuan PIP/KIP bagi keluarga yang membutuhkan.'}
              </p>
            </div>
            <div className="shrink-0 w-full sm:w-auto">
              <Link
                href="/spmb"
                className="w-full sm:w-auto px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Lihat Jadwal &amp; Syarat</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Berita Terbaru */}
        {news.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-1">
                  Berita &amp; Pengumuman
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Kabar Terbaru Sekolah
                </h2>
              </div>
              <Link
                href="/berita"
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900"
              >
                <span>Lihat semua berita</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={item.foto_url}
                      alt={item.judul}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <time className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-[#1d4ed8]" />
                        <span>{formatTanggalIndonesia(item.tanggal)}</span>
                      </time>
                      <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                        {item.judul}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">
                        {item.isi}
                      </p>
                    </div>
                    <Link
                      href={`/berita/${item.slug}`}
                      className="pt-3 border-t border-slate-100 text-sm font-semibold text-[#1d4ed8] hover:text-blue-900 inline-flex items-center justify-between"
                    >
                      <span>Baca berita</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
