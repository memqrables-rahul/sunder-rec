import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './LoadingScreen';
import { AlbumCover } from './AlbumCover';
import { AlbumPage } from './AlbumPage';
import { Sheet } from './Sheet';
import { MusicIcon, RotateCwIcon } from 'lucide-react';

const COVER = '/00.jpg';

const REAL_IMAGES = [
  '/01.jpg', '/02.jpg', '/03.jpg', '/04.jpg', '/05.jpg',
  '/06.jpg', '/07.jpg', '/08.jpg', '/09.jpg', '/10.jpg',
  '/11.jpg', '/12.jpg', '/13.jpg', '/14.jpg', '/15.jpg',
  '/16.jpg', '/17.jpg', '/18.jpg', '/19.jpg', '/20.jpg',
  '/21.jpg', '/22.jpg', '/23.jpg', '/24.jpg', '/25.jpg',
  '/26.jpg', '/27.jpg', '/28.jpg', '/29.jpg', '/30.jpg',
  '/31.jpg', '/32.jpg', '/33.jpg', '/34.jpg', '/35.jpg',
  '/36.jpg', '/37.jpg', '/38.jpg', '/39.jpg'
];

// ── Change this to however many pages you have ──────────────────────────────
const TOTAL_PAGES = 39;
// ────────────────────────────────────────────────────────────────────────────

const ALL_IMAGES = Array.from({ length: TOTAL_PAGES }, (_, i) =>
  REAL_IMAGES[i % REAL_IMAGES.length]
);

// const MUSIC_URL =
//   'https://cdn.pixabay.com/audio/2022/02/22/audio_d1718ab41b.mp3';
const MUSIC_URL = '/audio/bg.mp3';

// Sheets rendered each side of current page
const RENDER_WINDOW = 2;

// ── Build ALL sheet face nodes ONCE at module level (outside React) ──────────
// This means React never reconstructs them, just slices the array.
const TOTAL_SHEETS = TOTAL_PAGES + 1;

const SHEETS_DATA: { front: React.ReactNode; back: React.ReactNode }[] = (() => {
  const arr = [];
  arr.push({
    front: <AlbumCover coverImage={COVER} />,
    back: <AlbumPage photo={ALL_IMAGES[0]} variant="spread-left" isLeft />,
  });
  for (let i = 1; i < TOTAL_PAGES; i++) {
    arr.push({
      front: <AlbumPage photo={ALL_IMAGES[i - 1]} variant="spread-right" />,
      back: <AlbumPage photo={ALL_IMAGES[i]} variant="spread-left" isLeft />,
    });
  }
  arr.push({
    front: <AlbumPage photo={ALL_IMAGES[TOTAL_PAGES - 1]} variant="spread-right" />,
    back: <AlbumCover isBack />,
  });
  return arr;
})();
// ────────────────────────────────────────────────────────────────────────────

export function PhotoAlbum() {
  const [isLoading,      setIsLoading]      = useState(true);
  const [currentSheet,   setCurrentSheet]   = useState(0);
  const [isLandscape,    setIsLandscape]    = useState(() => window.innerWidth < 768);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef    = useRef<HTMLAudioElement>(null);
  const preloaded   = useRef<Set<string>>(new Set());
  const isAnimating = useRef(false);
  // Ref-only album offset so CSS transition handles it — no framer-motion
  const albumRef = useRef<HTMLDivElement>(null);

  // ── Loading ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  // ── Orientation ───────────────────────────────────────────────────────────
  useEffect(() => {
    const onResize = () => { if (window.innerWidth < 768) setIsLandscape(true); };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── Image preload window ──────────────────────────────────────────────────
  const preloadImage = useCallback((src: string) => {
    if (!preloaded.current.has(src)) {
      preloaded.current.add(src);
      const img = new Image();
      img.src = src;
    }
  }, []);

  useEffect(() => {
    preloadImage(COVER);
    const win = 8;
    const s = Math.max(0, currentSheet - win);
    const e = Math.min(TOTAL_PAGES - 1, currentSheet + win);
    for (let i = s; i <= e; i++) if (ALL_IMAGES[i]) preloadImage(ALL_IMAGES[i]);
  }, [currentSheet, preloadImage]);

  // ── Music ─────────────────────────────────────────────────────────────────
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isMusicPlaying) audioRef.current.pause();
    else audioRef.current.play().catch(() => {});
    setIsMusicPlaying(p => !p);
  };

  // ── Album container offset (pure CSS — zero JS on every frame) ────────────
  const getAlbumX = (sheet: number) => {
    if (sheet === 0)            return '-25%';
    if (sheet === TOTAL_SHEETS) return '25%';
    return '0%';
  };

  // ── Navigation ────────────────────────────────────────────────────────────
  const go = useCallback((dir: 1 | -1) => {
    if (isAnimating.current) return;
    setCurrentSheet(prev => {
      const next = prev + dir;
      if (next < 0 || next > TOTAL_SHEETS) return prev;
      isAnimating.current = true;
      setTimeout(() => { isAnimating.current = false; }, 820);
      return next;
    });
  }, []);

  const handleNext = useCallback(() => go(1),  [go]);
  const handlePrev = useCallback(() => go(-1), [go]);

  // ── Keyboard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft')  handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleNext, handlePrev]);

  // ── Touch swipe ───────────────────────────────────────────────────────────
  const touchX = useRef(0);
  useEffect(() => {
    const onStart = (e: TouchEvent) => { touchX.current = e.touches[0].clientX; };
    const onEnd   = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 45) dx < 0 ? handleNext() : handlePrev();
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend',   onEnd,   { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend',   onEnd);
    };
  }, [handleNext, handlePrev]);

  // ── Virtual slice ─────────────────────────────────────────────────────────
  const visibleSheets = useMemo(() => {
    const start = Math.max(0, currentSheet - RENDER_WINDOW);
    const end   = Math.min(TOTAL_SHEETS - 1, currentSheet + RENDER_WINDOW);
    return SHEETS_DATA.slice(start, end + 1).map((s, offset) => ({
      ...s,
      index: start + offset,
    }));
  }, [currentSheet]);

  const isOpen = currentSheet > 0 && currentSheet < TOTAL_SHEETS;

  return (
    <div className="relative w-full h-screen bg-wood overflow-hidden">
      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none z-10"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.75) 100%)' }} />

      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {/* Rotatable container */}
      <div
        className="absolute inset-0 z-20 flex flex-col"
        style={{
          width:     isLandscape ? '100vh' : '100vw',
          height:    isLandscape ? '100vw' : '100vh',
          top:       isLandscape ? 'calc((100vh - 100vw) / 2)' : '0',
          left:      isLandscape ? 'calc((100vw - 100vh) / 2)' : '0',
          transform: isLandscape ? 'rotate(90deg)' : 'none',
          transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* ── Top Bar ─────────────────────────────────────────────────────── */}
        <div className="relative z-30 flex items-center justify-between px-4 md:px-8 py-3 md:py-4 shrink-0">
          <button
            onClick={toggleMusic}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-black/50 transition-all"
          >
            {isMusicPlaying ? (
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MusicIcon className="w-4 h-4 md:w-5 md:h-5" />
              </motion.div>
            ) : (
              <MusicIcon className="w-4 h-4 md:w-5 md:h-5 opacity-50" />
            )}
            <span className="text-xs md:text-sm font-['Inter'] tracking-wide hidden sm:inline">
              {isMusicPlaying ? 'Playing' : 'Music'}
            </span>
          </button>

          <div className="flex flex-col items-center">
            <h2 className="font-['Playfair_Display'] text-sm sm:text-lg md:text-2xl text-[#fcf6ba] tracking-wide font-semibold drop-shadow-lg whitespace-nowrap">
              SundarRaj <span className="text-[#bf953f] font-normal">&</span> Sugirtha
            </h2>
            <p className="font-['Inter'] text-[8px] sm:text-[10px] md:text-xs text-[#bf953f]/80 tracking-[0.25em] uppercase mt-0.5">
              06th February 2026
            </p>
          </div>

          <button
            onClick={() => setIsLandscape(p => !p)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-black/50 transition-all"
          >
            <RotateCwIcon className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-xs md:text-sm font-['Inter'] tracking-wide hidden sm:inline">
              {isLandscape ? 'Rotate' : 'Rotate'}
            </span>
          </button>
        </div>

        {/* ── Album Area ──────────────────────────────────────────────────── */}
        <div className="flex-1 flex items-center justify-center relative min-h-0">
          {!isLoading && (
            // Pure CSS transition — no Framer Motion re-renders on navigation
            <div
              ref={albumRef}
              className="relative w-[95%] max-w-[1200px] aspect-[3/1]"
              style={{
                transform:  `translateX(${getAlbumX(currentSheet)})`,
                transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
                opacity: 1,
              }}
            >
              <div className="w-full h-full" style={{ perspective: '2500px' }}>
                {/* Base shadow */}
                <div
                  className="absolute top-4 bottom-4 rounded-lg pointer-events-none"
                  style={{
                    left:       currentSheet === 0 ? '50%' : '0',
                    right:      currentSheet === TOTAL_SHEETS ? '50%' : '0',
                    background: 'rgba(0,0,0,0.5)',
                    filter:     'blur(20px)',
                    opacity:    isOpen ? 0.8 : 0.5,
                    transition: 'left 0.75s ease, right 0.75s ease, opacity 0.75s ease',
                  }}
                />

                {/* ── Virtualized Sheets ─────────────────────────────────── */}
                <div className="absolute inset-0 preserve-3d">
                  {visibleSheets.map(({ front, back, index }) => (
                    <Sheet
                      key={index}
                      index={index}
                      currentSheet={currentSheet}
                      totalSheets={TOTAL_SHEETS}
                      front={front}
                      back={back}
                    />
                  ))}
                </div>

                {/* Prev */}
                {currentSheet > 0 && (
                  <div
                    className="absolute top-0 left-0 w-1/2 h-full cursor-pointer z-50 flex items-center justify-start px-4 md:px-8 group"
                    onClick={handlePrev}
                  >
                    <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Next */}
                {currentSheet < TOTAL_SHEETS && (
                  <div
                    className="absolute top-0 right-0 w-1/2 h-full cursor-pointer z-50 flex items-center justify-end px-4 md:px-8 group"
                    onClick={handleNext}
                  >
                    <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Progress ────────────────────────────────────────────────────── */}
        {!isLoading && (
          <div className="relative z-30 flex flex-col items-center justify-center pb-4 md:pb-6 shrink-0 px-8">
            <p className="font-['Inter'] text-xs md:text-sm text-[#bf953f] tracking-widest uppercase mb-2">
              Page {currentSheet} of {TOTAL_SHEETS}
            </p>
            <div className="w-full max-w-xs h-[1px] bg-white/10 relative">
              <div
                className="absolute top-0 left-0 h-full bg-[#bf953f]"
                style={{
                  width: `${(currentSheet / TOTAL_SHEETS) * 100}%`,
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
