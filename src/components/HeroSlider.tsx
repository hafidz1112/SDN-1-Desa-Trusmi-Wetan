'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  GraduationCap,
  School,
} from 'lucide-react';

export interface HeroSlideItem {
  id?: number | string;
  badge?: string | null;
  title: string;
  subtitle?: string | null;
  primary_btn_text?: string | null;
  primary_btn_href?: string | null;
  secondary_btn_text?: string | null;
  secondary_btn_href?: string | null;
  bg_image?: string | null;
  media_id?: number | null;
  urutan?: number;
  status?: string;
}

interface HeroSliderProps {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  heroMediaUrl?: string | null;
  slides?: HeroSlideItem[];
}

export default function HeroSlider({
  heroTitle,
  heroSubtitle,
  heroMediaUrl,
  slides,
}: HeroSliderProps) {
  const iconList = [School, GraduationCap, Award];

  const effectiveSlides =
    slides && slides.length > 0
      ? slides.map((s, idx) => ({
          id: s.id ?? idx + 1,
          badge: s.badge || 'SDN 1 Trusmi Wetan',
          badgeIcon: iconList[idx % iconList.length],
          title: s.title || 'Website Resmi SDN 1 Trusmi Wetan',
          subtitle:
            s.subtitle ||
            'Portal informasi pendidikan, kegiatan belajar, prestasi siswa, dan penerimaan murid baru SDN 1 Trusmi Wetan.',
          primaryBtn: {
            text: s.primary_btn_text || 'Informasi SPMB',
            href: s.primary_btn_href || '/spmb',
          },
          secondaryBtn: {
            text: s.secondary_btn_text || 'Profil Sekolah',
            href: s.secondary_btn_href || '/profil',
          },
          bgImage: s.bg_image || heroMediaUrl || null,
        }))
      : [
          {
            id: 1,
            badge: 'SDN 1 Trusmi Wetan, Cirebon',
            badgeIcon: School,
            title: heroTitle || 'Website Resmi SDN 1 Trusmi Wetan',
            subtitle:
              heroSubtitle ||
              'Portal informasi pendidikan dasar, kegiatan siswa, prestasi, dan pendaftaran murid baru di Kecamatan Plered, Kabupaten Cirebon.',
            primaryBtn: { text: 'Informasi SPMB', href: '/spmb' },
            secondaryBtn: { text: 'Profil Sekolah', href: '/profil' },
            bgImage: heroMediaUrl,
          },
        ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const activeIndex = currentIndex >= effectiveSlides.length ? 0 : currentIndex;

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? effectiveSlides.length - 1 : prev - 1));
  }, [effectiveSlides.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === effectiveSlides.length - 1 ? 0 : prev + 1));
  }, [effectiveSlides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 40) nextSlide();
      else if (distance < -40) prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  const handleMouseEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsPaused(true);
    }
  };

  useEffect(() => {
    if (effectiveSlides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === effectiveSlides.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, effectiveSlides.length]);

  const current = effectiveSlides[activeIndex];
  const BadgeIcon = current.badgeIcon;

  return (
    <section
      aria-label="Banner Utama"
      className="relative bg-[#071933] text-white min-h-[calc(100dvh-97px)] sm:min-h-[calc(100dvh-113px)] lg:min-h-[clamp(580px,calc(100dvh-113px),700px)] flex items-center overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {current.bgImage ? (
          <Image
            key={`${current.bgImage}_${current.id}`}
            src={current.bgImage}
            alt={current.title || 'SDN 1 Trusmi Wetan'}
            fill
            className="object-cover opacity-35 transition-opacity duration-500"
            priority
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#071933] via-[#0d2f5e] to-[#081d3d]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071933]/95 via-[#0b274d]/80 to-[#071933]/40" />
      </div>

      {/* Content */}
      <div
        key={`slide-${current.id}-${activeIndex}`}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-16 py-12 pb-20 sm:py-20 lg:py-24 lg:pb-28 w-full"
      >
        <div className="max-w-2xl space-y-5 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-semibold">
            <BadgeIcon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>{current.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[46px] font-extrabold text-white tracking-tight leading-[1.18]">
            {current.title}
          </h1>

          <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl">
            {current.subtitle}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href={current.primaryBtn.href}
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2"
            >
              <span>{current.primaryBtn.text}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={current.secondaryBtn.href}
              className="px-6 py-3 rounded-xl border border-white/50 hover:bg-white/10 text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>{current.secondaryBtn.text}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      {effectiveSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide sebelumnya"
            className="hidden lg:flex absolute left-5 top-1/2 -translate-y-1/2 items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-slate-900/45 text-white hover:bg-white/20 transition-colors z-20 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide selanjutnya"
            className="hidden lg:flex absolute right-5 top-1/2 -translate-y-1/2 items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-slate-900/45 text-white hover:bg-white/20 transition-colors z-20 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom indicator bar (includes prev/next on mobile & tablet) */}
          <div className="absolute bottom-6 lg:bottom-14 inset-x-0 z-20 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Slide sebelumnya"
              className="lg:hidden p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {effectiveSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Buka slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer h-2 ${
                    activeIndex === idx
                      ? 'w-7 bg-amber-400'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Slide selanjutnya"
              className="lg:hidden p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
