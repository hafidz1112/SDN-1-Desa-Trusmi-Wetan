import React from 'react';
import { query } from '@/lib/db';
import GalleryGrid from '@/components/GalleryGrid';

export const dynamic = 'force-dynamic';

async function getGalleryData() {
  const [albums, items] = await Promise.all([
    query('SELECT * FROM gallery_albums ORDER BY nama_album ASC'),
    query(`
      SELECT g.*, m.file_path as foto_url, a.nama_album
      FROM gallery_items g
      LEFT JOIN media m ON g.media_id = m.id
      LEFT JOIN gallery_albums a ON g.album_id = a.id
      WHERE g.status = 'terbit'
      ORDER BY g.id DESC
    `),
  ]);

  return { albums, items };
}

export default async function GaleriPage() {
  const { albums, items } = await getGalleryData();

  return (
    <div className="py-8 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#1d4ed8] uppercase">
            Dokumentasi
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f3b7a] tracking-tight">
            Galeri Foto Sekolah
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Kumpulan foto kegiatan belajar, upacara, lomba, dan lingkungan SDN 1 Trusmi Wetan.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryGrid albums={albums} items={items} />
      </div>
    </div>
  );
}
