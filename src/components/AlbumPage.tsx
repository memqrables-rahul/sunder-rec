import React, { memo } from 'react';

interface AlbumPageProps {
  photo?: string;
  caption?: string;
  isLeft?: boolean;
  variant?: 'cover' | 'spread-left' | 'spread-right' | 'blank';
  isActive?: boolean; // 👈 NEW (important for performance)
}

// Only re-render if important props change
export const AlbumPage = memo(function AlbumPage({
  photo,
  caption,
  isLeft = false,
  variant = 'spread-right',
  isActive = false,
}: AlbumPageProps) {
  const isSpreadLeft  = variant === 'spread-left';
  const isSpreadRight = variant === 'spread-right';

  return (
    <div
      className={`w-full h-full relative overflow-hidden ${
        isLeft ? 'page-edge-left' : 'page-edge-right'
      } bg-paper`}
      style={{
        contain: 'layout paint size', // 👈 better than strict
        willChange: 'transform',
        transform: 'translateZ(0)',
      }}
    >
      {/* Spine shadow (lightweight) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          [isLeft ? 'right' : 'left']: 0,
          width: 40,
          background: isLeft
            ? 'linear-gradient(to left, rgba(0,0,0,0.12), transparent)'
            : 'linear-gradient(to right, rgba(0,0,0,0.12), transparent)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ── SPREAD IMAGE ───────────────────────── */}
      {photo && (isSpreadLeft || isSpreadRight) && (
        <div
          className="relative w-full h-full"
          style={{
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        >
          <img
            src={photo}
            alt={caption || 'Album photo'}
            loading={isActive ? 'eager' : 'lazy'} // 👈 KEY FIX
            fetchPriority={isActive ? 'high' : 'auto'}
            decoding="async"
            style={{
              position: 'absolute',
              top: 0,
              [isSpreadLeft ? 'left' : 'right']: 0,
              width: '200%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: isSpreadLeft ? 'left' : 'right',

              // 👇 GPU optimization
              willChange: 'transform',
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden',
            }}
          />

          {/* Lightweight overlay instead of heavy shadow */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(0,0,0,0.1), transparent)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* Caption */}
          {caption && (
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
                padding: '10px 16px',
                zIndex: 2,
              }}
            >
              <p className="font-['Playfair_Display'] text-xs sm:text-sm md:text-base text-white/90 italic text-center drop-shadow">
                {caption}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── COVER IMAGE ───────────────────────── */}
      {photo && variant === 'cover' && (
        <div
          className="relative w-full h-full"
          style={{
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        >
          <img
            src={photo}
            alt={caption || 'Album cover'}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'translateZ(0)',
            }}
          />

          {/* Light overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.15), transparent)',
            }}
          />
        </div>
      )}

      {/* ── BLANK PAGE ───────────────────────── */}
      {(!photo || variant === 'blank') && (
        <div className="w-full h-full bg-paper" />
      )}
    </div>
  );
},
(prev, next) =>
  prev.photo === next.photo &&
  prev.variant === next.variant &&
  prev.caption === next.caption &&
  prev.isActive === next.isActive
);