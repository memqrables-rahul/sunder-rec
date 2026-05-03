import React, { memo } from 'react';

interface AlbumPageProps {
  photo?: string;
  caption?: string;
  isLeft?: boolean;
  variant?: 'cover' | 'spread-left' | 'spread-right' | 'blank';
}

// Only re-render if photo or variant changes
export const AlbumPage = memo(function AlbumPage({
  photo,
  caption,
  isLeft = false,
  variant = 'spread-right',
}: AlbumPageProps) {
  const isSpreadLeft  = variant === 'spread-left';
  const isSpreadRight = variant === 'spread-right';

  return (
    <div
      className={`w-full h-full relative overflow-hidden ${isLeft ? 'page-edge-left' : 'page-edge-right'} bg-paper`}
      style={{ contain: 'strict' }}
    >
      {/* Spine shadow */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0,
        [isLeft ? 'right' : 'left']: 0,
        width: 48,
        background: isLeft
          ? 'linear-gradient(to left, rgba(0,0,0,0.15), transparent)'
          : 'linear-gradient(to right, rgba(0,0,0,0.15), transparent)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />

      {photo && (isSpreadLeft || isSpreadRight) && (
        <div className="relative w-full h-full">
          <img
            src={photo}
            alt={caption || 'Album photo'}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              position: 'absolute',
              top: 0,
              [isSpreadLeft ? 'left' : 'right']: 0,
              width: '200%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: isSpreadLeft ? 'left' : 'right',
              // GPU-layer hint so the browser doesn't repaint this during flip
              willChange: 'auto',
              transform: 'translateZ(0)',
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.15)',
            pointerEvents: 'none',
            zIndex: 1,
          }} />
          {caption && (
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
              padding: '12px 20px',
              zIndex: 2,
            }}>
              <p className="font-['Playfair_Display'] text-sm md:text-lg text-white/90 italic text-center drop-shadow-lg">
                {caption}
              </p>
            </div>
          )}
        </div>
      )}

      {photo && variant === 'cover' && (
        <div className="relative w-full h-full">
          <img
            src={photo}
            alt={caption || 'Album cover'}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            style={{ transform: 'translateZ(0)' }}
          />
          <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] pointer-events-none z-10" />
        </div>
      )}

      {(!photo || variant === 'blank') && (
        <div className="w-full h-full bg-paper" />
      )}
    </div>
  );
}, (prev, next) => prev.photo === next.photo && prev.variant === next.variant && prev.caption === next.caption);
