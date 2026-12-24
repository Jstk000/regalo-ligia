import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music,
  Pause,
  Play,
  VolumeX,
} from 'lucide-react';

const SLIDE_DURATION_MS = 4000;
const FADE_DURATION_MS = 850;

export default function MovieMode({
  photos,
  isFavorite,
  onToggleFavorite,
  isMusicPlaying,
  onToggleMusic,
  onFinish,
  onBack,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitingSlide, setExitingSlide] = useState(null);
  const [slideKey, setSlideKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastTickRef = useRef(null);
  const clearExitTimeoutRef = useRef(null);
  const finishedRef = useRef(false);

  const total = photos.length;
  const currentPhoto = photos[currentIndex];

  const transitionToIndex = useCallback(
    (nextIdx) => {
      if (nextIdx === currentIndex || nextIdx < 0 || nextIdx >= total) return;

      if (clearExitTimeoutRef.current) {
        window.clearTimeout(clearExitTimeoutRef.current);
      }

      setExitingSlide({
        photo: photos[currentIndex],
        index: currentIndex,
        key: slideKey,
      });

      setCurrentIndex(nextIdx);
      setSlideKey((k) => k + 1);
      elapsedRef.current = 0;
      lastTickRef.current = null;
      setProgress(0);

      clearExitTimeoutRef.current = window.setTimeout(() => {
        setExitingSlide(null);
      }, FADE_DURATION_MS + 60);
    },
    [currentIndex, photos, slideKey, total]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < total - 1) {
      transitionToIndex(currentIndex + 1);
    } else if (!finishedRef.current) {
      finishedRef.current = true;
      onFinish();
    }
  }, [currentIndex, onFinish, total, transitionToIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      transitionToIndex(currentIndex - 1);
    }
  }, [currentIndex, transitionToIndex]);

  const handleTogglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  // Preload adjacent images for instant smooth crossfades
  useEffect(() => {
    const preloadIndexes = [currentIndex + 1, currentIndex + 2, currentIndex - 1];
    preloadIndexes.forEach((idx) => {
      if (idx >= 0 && idx < total) {
        const img = new Image();
        img.src = photos[idx].src;
      }
    });
  }, [currentIndex, photos, total]);

  // Accurate pauseable 5-second timer
  useEffect(() => {
    if (total === 0) return undefined;

    if (isPaused) {
      lastTickRef.current = null;
      return undefined;
    }

    let rafId;
    const tick = (now) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      const pct = Math.min(100, (elapsedRef.current / SLIDE_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        if (currentIndex < total - 1) {
          transitionToIndex(currentIndex + 1);
        } else if (!finishedRef.current) {
          finishedRef.current = true;
          onFinish();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [currentIndex, isPaused, onFinish, total, transitionToIndex]);

  // Clean up exit timeout on unmount
  useEffect(() => {
    return () => {
      if (clearExitTimeoutRef.current) {
        window.clearTimeout(clearExitTimeoutRef.current);
      }
    };
  }, []);

  // Keyboard shortcuts for TV / desktop projection
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === ' ') {
        event.preventDefault();
        handleTogglePause();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        onBack();
      } else if (event.key.toLowerCase() === 'm') {
        event.preventDefault();
        onToggleMusic();
      } else if (event.key.toLowerCase() === 'f' && currentPhoto) {
        event.preventDefault();
        onToggleFavorite(currentPhoto.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPhoto, handleNext, handlePrev, handleTogglePause, onBack, onToggleFavorite, onToggleMusic]);

  if (!currentPhoto) {
    return (
      <main className="velvet-bg min-h-[100dvh] flex flex-col items-center justify-center p-6 text-[#FFF6E5]">
        <p className="text-2xl font-bold">No se encontraron fotos en el álbum.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 min-h-[60px] rounded-2xl bg-[#D9A84E] px-8 py-3 text-xl font-extrabold text-[#3B0D14]"
        >
          Volver
        </button>
      </main>
    );
  }

  const currentFavorited = isFavorite(currentPhoto.id);

  return (
    <main className="h-[100dvh] w-full flex flex-col overflow-hidden bg-[#18070A] text-[#FFF8EC] select-none">
      {/* Photo Stage: dedicated full remaining height so controls never cover faces */}
      <section className="relative flex-1 min-h-0 w-full overflow-hidden">
        {/* Exiting slide (smooth crossfade out) */}
        {exitingSlide && (
          <div
            key={`exit-${exitingSlide.key}`}
            className="movie-fade-out pointer-events-none absolute inset-0 z-10 overflow-hidden"
          >
            <img
              src={exitingSlide.photo.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover scale-115 blur-2xl brightness-[0.38] saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(22,6,9,0.72)_100%)]" />
            <div className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-6 md:p-8">
              <img
                src={exitingSlide.photo.src}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.72)]"
              />
            </div>
          </div>
        )}

        {/* Current active slide with blurred same-photo backdrop + uncropped object-contain + subtle Ken Burns */}
        <div
          key={`active-${slideKey}`}
          className="movie-fade-in absolute inset-0 z-20 overflow-hidden"
        >
          <img
            src={currentPhoto.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover scale-115 blur-2xl brightness-[0.38] saturate-125"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(22,6,9,0.72)_100%)]" />

          <div className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-6 md:p-8">
            <img
              src={currentPhoto.src}
              alt={`Recuerdo ${currentIndex + 1} de ${total}`}
              className={`h-full w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.72)] ken-burns-${
                currentIndex % 4
              }`}
              style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            />
          </div>
        </div>

        {/* Minimal high-contrast top indicator */}
        <div className="pointer-events-none absolute top-3 sm:top-5 inset-x-4 sm:inset-x-6 z-30 flex items-center justify-between gap-3">
          <div className="rounded-full border border-[#E5C072]/55 bg-[#2A0B11]/80 px-4 sm:px-5 py-1.5 backdrop-blur-md shadow-lg">
            <span className="text-lg sm:text-xl font-extrabold tracking-wide text-[#FFF5E0]">
              {currentIndex + 1} / {total}
            </span>
          </div>

          {isPaused && (
            <div className="rounded-full border-2 border-[#F0D18A] bg-[#5C1420]/90 px-4 sm:px-5 py-1.5 backdrop-blur-md shadow-lg">
              <span className="text-base sm:text-lg font-extrabold text-[#FFF7E6]">
                En pausa
              </span>
            </div>
          )}
        </div>

        {/* Smooth golden progress bar for the 5-second interval */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 z-30 h-1.5 bg-[#FFF5E0]/15">
          <div
            className="h-full bg-gradient-to-r from-[#C99A45] via-[#F4D98D] to-[#E5B85B] transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Dedicated Bottom Control Bar: huge, high-contrast buttons for mobile & TV */}
      <nav
        aria-label="Controles de la película"
        className="relative z-40 w-full border-t-2 border-[#C99A45]/45 bg-[#2B0B12]/98 px-2.5 py-3 sm:px-5 sm:py-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {/* Anterior */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 border-[#D9B46A]/55 bg-[#4B131E] px-2 sm:px-4 py-2 text-[#FFF8EC] font-extrabold transition hover:bg-[#611927] active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base lg:text-lg leading-tight">Anterior</span>
          </button>

          {/* Pausar / Reanudar */}
          <button
            type="button"
            onClick={handleTogglePause}
            className="flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 border-[#FFF1C4] bg-gradient-to-b from-[#EBC878] to-[#C89438] px-2 sm:px-4 py-2 text-[#3B0D14] font-extrabold shadow-md transition hover:brightness-105 active:scale-[0.97]"
          >
            {isPaused ? (
              <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-[#3B0D14] shrink-0" aria-hidden="true" />
            ) : (
              <Pause className="h-6 w-6 sm:h-7 sm:w-7 fill-[#3B0D14] shrink-0" aria-hidden="true" />
            )}
            <span className="text-sm sm:text-base lg:text-lg leading-tight">
              {isPaused ? 'Reanudar' : 'Pausar'}
            </span>
          </button>

          {/* Siguiente */}
          <button
            type="button"
            onClick={handleNext}
            className="flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 border-[#D9B46A]/55 bg-[#4B131E] px-2 sm:px-4 py-2 text-[#FFF8EC] font-extrabold transition hover:bg-[#611927] active:scale-[0.97]"
          >
            <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 lg:order-2" aria-hidden="true" />
            <span className="text-sm sm:text-base lg:text-lg leading-tight lg:order-1">
              Siguiente
            </span>
          </button>

          {/* Corazón de Favorita */}
          <button
            type="button"
            onClick={() => onToggleFavorite(currentPhoto.id)}
            aria-pressed={currentFavorited}
            className={`flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 px-2 sm:px-4 py-2 font-extrabold transition active:scale-[0.97] ${
              currentFavorited
                ? 'border-[#FFE199] bg-[#B82039] text-[#FFFDF8] shadow-[0_0_18px_rgba(214,48,74,0.5)]'
                : 'border-[#D9B46A]/55 bg-[#4B131E] text-[#FFF8EC] hover:bg-[#611927]'
            }`}
          >
            <Heart
              className={`h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform ${
                currentFavorited ? 'fill-[#FFFDF8] text-[#FFFDF8] scale-110' : 'text-[#F5DC96]'
              }`}
              aria-hidden="true"
            />
            <span className="text-sm sm:text-base lg:text-lg leading-tight whitespace-nowrap">
              {currentFavorited ? 'En favoritas' : 'Favorita'}
            </span>
          </button>

          {/* Música: Sí / No */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className={`flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 px-2 sm:px-4 py-2 font-extrabold transition active:scale-[0.97] ${
              isMusicPlaying
                ? 'border-[#E8C97E] bg-[#6E1B2B] text-[#FFF7E2]'
                : 'border-[#D9B46A]/45 bg-[#3A1018] text-[#E6D4C2] hover:bg-[#4F1622]'
            }`}
          >
            {isMusicPlaying ? (
              <Music className="h-6 w-6 sm:h-7 sm:w-7 text-[#F5DC96] shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-6 w-6 sm:h-7 sm:w-7 text-[#D9B46A] shrink-0" aria-hidden="true" />
            )}
            <span className="text-sm sm:text-base lg:text-lg leading-tight whitespace-nowrap">
              {isMusicPlaying ? 'Música: Sí' : 'Música: No'}
            </span>
          </button>

          {/* Volver */}
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[60px] sm:min-h-[66px] flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2.5 rounded-2xl border-2 border-[#F2E2C4]/70 bg-[#FAF1E2] px-2 sm:px-4 py-2 text-[#5C1420] font-extrabold transition hover:bg-[#FFFDF8] active:scale-[0.97]"
          >
            <ArrowLeft className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base lg:text-lg leading-tight">Volver</span>
          </button>
        </div>
      </nav>
    </main>
  );
}
