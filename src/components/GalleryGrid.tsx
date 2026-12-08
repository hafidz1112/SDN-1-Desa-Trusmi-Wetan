'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Camera, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';

interface GalleryItem {
  id: number;
  keterangan: string | null;
  album_id: number | null;
  foto_url: string | null;
  nama_album: string | null;
  created_at?: string;
}

interface Album {
  id: number;
  nama_album: string;
}

interface GalleryGridProps {
  albums: Album[];
  items: GalleryItem[];
}

export default function GalleryGrid({ albums, items }: GalleryGridProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<number | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    selectedAlbum === 'all'
      ? items
      : items.filter((item) => item.album_id === selectedAlbum);

  const activePhoto = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, showPrev, showNext]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Album Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            setSelectedAlbum('all');
            setActiveIndex(null);
          }}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
            selectedAlbum === 'all'
              ? 'bg-[#1d4ed8] text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Semua Foto ({items.length})
        </button>
        {albums.map((album) => {
          const count = items.filter((it) => it.album_id === album.id).length;
          return (
            <button
              type="button"
              key={album.id}
              onClick={() => {
                setSelectedAlbum(album.id);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                selectedAlbum === album.id
                  ? 'bg-[#1d4ed8] text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {album.nama_album} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
          <Camera className="w-10 h-10 mx-auto mb-3 text-slate-300" />
          <p className="font-semibold text-slate-700 text-sm sm:text-base">
            Belum ada foto di album ini
          </p>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Dokumentasi foto akan ditambahkan secara berkala oleh sekolah.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredItems.map((item, idx) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="group text-left cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <ImageWithFallback
                  src={item.foto_url}
                  alt={item.keterangan || 'Foto Kegiatan SDN 1 Trusmi Wetan'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-2.5 rounded-full bg-white/95 text-slate-900 shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                {item.nama_album && (
                  <span className="absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/95 text-[#0f3b7a] shadow-xs">
                    {item.nama_album}
                  </span>
                )}
              </div>

              {item.keterangan && (
                <div className="p-3 sm:p-4 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-slate-700 line-clamp-2 leading-snug">
                    {item.keterangan}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors cursor-pointer"
              aria-label="Tutup foto"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[55dvh] sm:h-[65dvh] bg-slate-950 flex items-center justify-center">
              <ImageWithFallback
                src={activePhoto.foto_url}
                alt={activePhoto.keterangan || 'Foto kegiatan'}
                fill
                className="object-contain"
                priority
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Foto selanjutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {activePhoto.nama_album && (
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {activePhoto.nama_album}
                    </span>
                  )}
                  <span className="text-xs text-slate-400">
                    {(activeIndex ?? 0) + 1} / {filteredItems.length}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  {activePhoto.keterangan || 'Dokumentasi SDN 1 Trusmi Wetan'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="self-end sm:self-auto px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
