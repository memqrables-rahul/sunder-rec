# Digital Photo Album Viewer — Optimized

A smooth, full-HD capable photo album viewer for SundarRaj & Sugirtha.

## Performance Optimizations

This version is rebuilt for zero-lag page turning across 100+ full-HD images:

### 1. Virtual DOM Rendering
Only **7 sheets** (±3 from current page) are ever in the DOM at one time.
The original rendered all 50–100 sheets simultaneously — this eliminates ~95% of GPU load.

### 2. Pure CSS Flip Transitions
Each sheet uses a single CSS `transition: transform 0.85s` with `will-change: transform`.
This lets the GPU pre-composite each sheet layer, removing jank on page turns.
Framer Motion is still used for the album container entrance and UI elements only.

### 3. Smart Image Preloading
Images ±6 pages ahead are prefetched via `new Image()` in the background.
By the time you flip, the next page image is already decoded in browser memory.

### 4. Animation Lock
A `useRef`-based animation lock prevents rapid clicks from stacking flip animations.

### 5. CSS `contain: strict` on Pages
Each page panel uses `contain: strict`, isolating layout/paint to that element
and preventing cascade reflow to the rest of the DOM on image load.

### 6. All Components Memoized
`Sheet`, `AlbumPage`, and `AlbumCover` are wrapped in `React.memo` with custom
comparators so they never re-render unless their specific props change.

### 7. Keyboard & Swipe Navigation
- **Arrow keys**: ← → to flip pages
- **Swipe**: touch left/right on mobile

## Getting Started

```bash
npm install
npm run dev
```

## Adding Your Images

Edit `src/components/PhotoAlbum.tsx`:

```ts
const REAL_IMAGES = [
  '/your-photo-01.jpg',
  '/your-photo-02.jpg',
  // ...add all your images here
];

const TOTAL_PAGES = 100; // Set to your actual page count
```

Place image files in the `public/` folder. The album will cycle through
`REAL_IMAGES` to fill `TOTAL_PAGES` pages — update with your real paths.

## Scaling to More Pages

The virtual rendering means you can set `TOTAL_PAGES` to any number (200, 500...)
with no performance penalty. Only 7 sheet components exist in the DOM at any time.
