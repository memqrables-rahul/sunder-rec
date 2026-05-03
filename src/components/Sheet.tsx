import React, { memo } from 'react';

interface SheetProps {
  index: number;
  currentSheet: number;
  totalSheets: number;
  front: React.ReactNode;
  back: React.ReactNode;
}

// Custom comparator — only re-render when flip state actually changes
function areEqual(prev: SheetProps, next: SheetProps) {
  const wasFlipped = prev.currentSheet > prev.index;
  const isFlipped  = next.currentSheet > next.index;
  return wasFlipped === isFlipped && prev.index === next.index;
}

export const Sheet = memo(function Sheet({
  index,
  currentSheet,
  totalSheets,
  front,
  back,
}: SheetProps) {
  const isFlipped = currentSheet > index;
  const zIndex    = isFlipped ? index : totalSheets - index;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '50%', height: '100%',
        transformOrigin: 'left center',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        // cubic-bezier matches a real page-turn feel
        transition: 'transform 0.75s cubic-bezier(0.645, 0.045, 0.355, 1.000)',
        transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
        zIndex,
      }}
    >
      {/* Front */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden' as React.CSSProperties['WebkitBackfaceVisibility'],
        overflow: 'hidden',
        contain: 'strict',
      }}>
        {front}
        <div style={{
          position: 'absolute', inset: 0,
          background: isFlipped ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0)',
          pointerEvents: 'none',
          transition: 'background 0.4s',
        }} />
      </div>

      {/* Back */}
      <div style={{
        position: 'absolute', inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden' as React.CSSProperties['WebkitBackfaceVisibility'],
        transform: 'rotateY(180deg)',
        overflow: 'hidden',
        contain: 'strict',
      }}>
        {back}
        <div style={{
          position: 'absolute', inset: 0,
          background: !isFlipped ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0)',
          pointerEvents: 'none',
          transition: 'background 0.4s',
        }} />
      </div>
    </div>
  );
}, areEqual);
