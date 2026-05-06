import React, { memo } from 'react';
import { Phone, Instagram } from 'lucide-react';

interface AlbumCoverProps {
  isBack?: boolean;
  coverImage?: string;
}

export const AlbumCover = memo(function AlbumCover({
  isBack = false,
  coverImage,
}: AlbumCoverProps) {

  // ── FRONT COVER IMAGE ─────────────────────────────────
  if (coverImage) {
    return (
      <div className="w-full h-full relative overflow-hidden" style={{ contain: 'layout paint size' }}>
        <img
          src={coverImage}
          alt="Album cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover"
          style={{ transform: 'translateZ(0)' }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10"
          style={{ boxShadow: 'inset 0 0 40px rgba(0,0,0,0.4)' }} />

        {/* Spine shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-8 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.7), transparent)' }} />

        {/* Corners */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#bf953f] opacity-70" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#bf953f] opacity-70" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#bf953f] opacity-70" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#bf953f] opacity-70" />
      </div>
    );
  }

  // ── BACK COVER (UPDATED) ───────────────────────────────
  // ── BACK COVER (IMAGE VERSION) ───────────────────────────────
if (isBack) {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{ contain: 'layout paint size' }}
    >
      <img
        src="/back-cover.png"   // 👈 put your generated image in public folder
        alt="Back Cover"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="w-full h-full object-cover"
        style={{ transform: 'translateZ(0)' }}
      />

      {/* Premium overlay (optional for richness) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.4), transparent 40%)',
        }}
      />

      {/* Spine shadow */}
      <div
        className="absolute top-0 bottom-0 right-0 w-6 pointer-events-none"
        style={{
          background:
            'linear-gradient(to left, rgba(0,0,0,0.7), transparent)',
        }}
      />

      {/* Optional gold corners */}
      <div className="absolute top-2 left-2 w-5 h-5 border-t border-l border-[#bf953f] opacity-60" />
      <div className="absolute top-2 right-2 w-5 h-5 border-t border-r border-[#bf953f] opacity-60" />
      <div className="absolute bottom-2 left-2 w-5 h-5 border-b border-l border-[#bf953f] opacity-60" />
      <div className="absolute bottom-2 right-2 w-5 h-5 border-b border-r border-[#bf953f] opacity-60" />
    </div>
  );
}

  // ── DEFAULT FRONT TEXT COVER ───────────────────────────
  return (
    <div
      className="w-full h-full bg-leather relative overflow-hidden flex flex-col items-center justify-center"
      style={{ contain: 'layout paint size' }}
    >
      <div className="absolute inset-3 border-2 border-dashed border-[#5a3a2a] rounded-sm opacity-60" />

      {/* Spine */}
      <div className="absolute top-0 bottom-0 left-0 w-8"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8), transparent)' }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        <div className="w-16 h-[1px] mb-6 opacity-60"
          style={{ background: 'linear-gradient(to right, transparent, #bf953f, transparent)' }} />

        <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-bold text-gold-foil text-center leading-tight tracking-wide">
          Our<br />Memories
        </h1>

        <div className="w-16 h-[1px] mt-6 opacity-60"
          style={{ background: 'linear-gradient(to right, transparent, #bf953f, transparent)' }} />

      </div>
    </div>
  );
});