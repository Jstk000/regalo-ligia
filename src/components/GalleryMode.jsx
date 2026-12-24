import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  X,
} from 'lucide-react';

const SWIPE_THRESHOLD_PX = 50;

export default function GalleryMode({
  photos,
  favoriteIds,
  isFavorite,
  onToggleFavorite,
  onBack,
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [viewer, setViewer] = useState(null);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const touchStartRef = useRef({ x: 0, y: 0, active: false });

  const favoritePhotos = useMemo(
    () => photos.filter((photo) => favoriteIds.includes(photo.id)),
    [photos, favoriteIds]
  );

  const displayedPhotos = activeTab === 'favorites' ? favoritePhotos : photos;

  const openViewer = (list, index) => {
    setViewer({ list, index });
    setDragOffsetX(0);
    setIsDragging(false);
  };

  const closeViewer = useCallback(() => {
    setViewer(null);
    setDragOffsetX(0);
    setIsDragging(false);
  }, []);

  const goPrev = useCallback(() => {
    setViewer((prev) => {
      if (!prev || prev.index <= 0) return prev;
      return { ...prev, index: prev.index - 1 };
    });
  }, []);

  const goNext = useCallback(() => {
    setViewer((prev) => {
      if (!prev || prev.index >= prev.list.length - 1) return prev;
      return { ...prev, index: prev.index + 1 };
    });
  }, []);

  // Lock body scroll & enable keyboard navigation while fullscreen viewer is open
  useEffect(() => {
    if (!viewer) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeViewer();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewer, closeViewer, goPrev, goNext]);

  // Preload adjacent fullscreen images
  useEffect(() => {
    if (!viewer) return;
    [viewer.index - 1, viewer.index + 1].forEach((idx) => {
      if (idx >= 0 && idx < viewer.list.length) {
        const img = new Image();
        img.src = viewer.list[idx].src;
      }
    });
  }, [viewer]);

  // Unified touch & mouse swipe handlers for fullscreen viewer
  const startSwipe = (clientX, clientY) => {
    touchStartRef.current = { x: clientX, y: clientY, active: true };
    setIsDragging(true);
    setDragOffsetX(0);
  };

  const moveSwipe = (clientX, clientY) => {
    if (!touchStartRef.current.active) return;
    const dx = clientX - touchStartRef.current.x;
    const dy = clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) * 0.8) {
      setDragOffsetX(dx);
    }
  };

  const endSwipe = () => {
    if (!touchStartRef.current.active) return;
    touchStartRef.current.active = false;
    setIsDragging(false);

    if (dragOffsetX <= -SWIPE_THRESHOLD_PX) {
      goNext();
    } else if (dragOffsetX >= SWIPE_THRESHOLD_PX) {
      goPrev();
    }
    setDragOffsetX(0);
  };

  const currentViewerPhoto = viewer ? viewer.list[viewer.index] : null;
  const currentViewerFav = currentViewerPhoto ? isFavorite(currentViewerPhoto.id) : false;

  return (
    <main className="album-paper-bg min-h-[100dvh] w-full pb-12">
      {/* Sticky Warm Header + Big Tabs */}
      <header className="sticky top-0 z-30 border-b-2 border-[#D9B46A]/60 bg-[#FAF3E8]/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-8 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl border-2 border-[#C99A45] bg-[#FFFDF8] px-4 sm:px-6 py-2.5 text-lg sm:text-xl font-extrabold text-[#6E1725] shadow-sm transition hover:bg-[#F5E9D6] active:scale-[0.97]"
            >
              <ArrowLeft className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>Volver</span>
            </button>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#6E1725] text-right">
              Álbum de Fotos
            </h1>
          </div>

          {/* Two Big Tabs: Todas / Mis favoritas ❤️ */}
          <div
            role="tablist"
            aria-label="Filtrar fotos"
            className="mt-3.5 grid grid-cols-2 gap-3 max-w-2xl mx-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`min-h-[58px] sm:min-h-[64px] rounded-2xl border-2 px-3 sm:px-6 py-3 text-lg sm:text-2xl font-extrabold transition active:scale-[0.98] ${
                activeTab === 'all'
                  ? 'border-[#E5C072] bg-[#7A1E2C] text-[#FFFDF8] shadow-md'
                  : 'border-[#C99A45]/70 bg-[#FFFDF8] text-[#6E1725] hover:bg-[#F6EBDC]'
              }`}
            >
              Todas ({photos.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'favorites'}
              onClick={() => setActiveTab('favorites')}
              className={`min-h-[58px] sm:min-h-[64px] rounded-2xl border-2 px-3 sm:px-6 py-3 text-lg sm:text-2xl font-extrabold transition active:scale-[0.98] ${
                activeTab === 'favorites'
                  ? 'border-[#E5C072] bg-[#7A1E2C] text-[#FFFDF8] shadow-md'
                  : 'border-[#C99A45]/70 bg-[#FFFDF8] text-[#6E1725] hover:bg-[#F6EBDC]'
              }`}
            >
              Mis favoritas ❤️ ({favoritePhotos.length})
            </button>
          </div>
        </div>
      </header>

      {/* Photo Grid (2 columns mobile, 4 columns desktop) */}
      <section className="mx-auto max-w-7xl px-3.5 pt-5 sm:px-8 sm:pt-8">
        {displayedPhotos.length === 0 ? (
          <div className="mx-auto mt-8 max-w-xl rounded-[2rem] border-2 border-[#D9B46A] bg-[#FFFDF8] p-8 sm:p-12 text-center shadow-md">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF0DE] border-2 border-[#D9B46A]">
              <Heart className="h-10 w-10 text-[#9B2436]" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#6E1725]">
              Aún no hay favoritas
            </h2>
            <p className="mt-3 text-xl sm:text-2xl font-semibold leading-relaxed text-[#4E2C31]">
              Toca cualquier foto para verla en grande y presiona el corazón ❤️ para
              guardarla aquí.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className="mt-7 min-h-[62px] rounded-2xl border-2 border-[#E5C072] bg-[#7A1E2C] px-8 py-3.5 text-xl sm:text-2xl font-extrabold text-[#FFFDF8] shadow-md transition hover:bg-[#8E2436] active:scale-[0.98]"
            >
              Ver todas las fotos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {displayedPhotos.map((photo, idx) => {
              const fav = isFavorite(photo.id);
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openViewer(displayedPhotos, idx)}
                  aria-label={`Ver recuerdo ${photo.number}${fav ? ', en favoritas' : ''}`}
                  className="group relative flex flex-col rounded-2xl border-2 border-[#DFC086]/80 bg-[#FFFDF8] p-1.5 sm:p-2 shadow-[0_6px_18px_rgba(92,20,32,0.1)] transition duration-200 hover:-translate-y-0.5 hover:border-[#B8862D] hover:shadow-[0_14px_28px_rgba(92,20,32,0.18)] active:scale-[0.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7A1E2C]"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#EFE2CC]">
                    <img
                      src={photo.src}
                      alt={`Recuerdo ${photo.number}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_22%] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {fav && (
                      <span
                        className="absolute top-2 right-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFF5DF] bg-[#B82039] shadow-md"
                        aria-hidden="true"
                      >
                        <Heart className="h-5 w-5 fill-[#FFFDF8] text-[#FFFDF8]" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Fullscreen Lightbox Viewer with Swipe, Huge Heart Button & Huge Close Button */}
      {viewer && currentViewerPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${viewer.index + 1} de ${viewer.list.length}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#160609] text-[#FFF8EC] select-none"
        >
          {/* Top Bar with Counter & Giant Close Button */}
          <div className="relative z-30 flex items-center justify-between gap-3 border-b border-[#C99A45]/35 bg-[#26090F]/95 px-4 py-3 sm:px-6 sm:py-4">
            <div className="rounded-full border border-[#E5C072]/55 bg-[#3D1019] px-4 sm:px-5 py-2">
              <span className="text-lg sm:text-2xl font-extrabold text-[#FFF5E0]">
                {viewer.index + 1} / {viewer.list.length}
              </span>
            </div>

            <button
              type="button"
              onClick={closeViewer}
              className="inline-flex min-h-[58px] sm:min-h-[64px] items-center gap-2.5 rounded-2xl border-2 border-[#E5C072] bg-[#FFFDF8] px-6 sm:px-8 py-2.5 text-xl sm:text-2xl font-extrabold text-[#6E1725] shadow-lg transition hover:bg-[#FAF0DE] active:scale-[0.97]"
            >
              <X className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" aria-hidden="true" />
              <span>Cerrar</span>
            </button>
          </div>

          {/* Center Fullscreen Photo Stage with Touch / Pointer Swipe */}
          <div
            className="relative flex-1 min-h-0 w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
            onTouchStart={(e) => {
              if (e.touches.length === 1) {
                startSwipe(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchMove={(e) => {
              if (e.touches.length === 1) {
                moveSwipe(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={endSwipe}
            onTouchCancel={endSwipe}
            onMouseDown={(e) => startSwipe(e.clientX, e.clientY)}
            onMouseMove={(e) => moveSwipe(e.clientX, e.clientY)}
            onMouseUp={endSwipe}
            onMouseLeave={endSwipe}
          >
            {/* Blurred ambient background of same photo */}
            <img
              src={currentViewerPhoto.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-115 blur-2xl brightness-[0.34] saturate-125"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(20,5,8,0.75)_100%)]" />

            {/* Uncropped foreground photo */}
            <div
              className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-6 md:px-24"
              style={{
                transform: `translate3d(${dragOffsetX}px, 0, 0)`,
                transition: isDragging ? 'none' : 'transform 220ms ease-out',
              }}
            >
              <img
                src={currentViewerPhoto.src}
                alt={`Recuerdo ${currentViewerPhoto.number}`}
                draggable={false}
                className="pointer-events-none h-full w-full object-contain drop-shadow-[0_18px_45px_rgba(0,0,0,0.75)]"
              />
            </div>

            {/* Large Desktop / TV Left & Right Overlay Arrows */}
            {viewer.index > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Foto anterior"
                className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 h-18 w-18 items-center justify-center rounded-full border-2 border-[#E5C072]/80 bg-[#2B0B12]/85 text-[#FFF7E2] shadow-xl backdrop-blur-sm transition hover:bg-[#5C1420] active:scale-95"
              >
                <ChevronLeft className="h-10 w-10" aria-hidden="true" />
              </button>
            )}

            {viewer.index < viewer.list.length - 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Foto siguiente"
                className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 h-18 w-18 items-center justify-center rounded-full border-2 border-[#E5C072]/80 bg-[#2B0B12]/85 text-[#FFF7E2] shadow-xl backdrop-blur-sm transition hover:bg-[#5C1420] active:scale-95"
              >
                <ChevronRight className="h-10 w-10" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Bar: Previous, Giant Heart Button, Next */}
          <div className="relative z-30 border-t-2 border-[#C99A45]/45 bg-[#26090F]/98 px-3 py-3 sm:px-6 sm:py-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="mx-auto flex max-w-3xl items-center justify-between gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={viewer.index === 0}
                aria-label="Foto anterior"
                className="flex min-h-[64px] min-w-[68px] sm:min-w-[140px] items-center justify-center gap-2 rounded-2xl border-2 border-[#D9B46A]/60 bg-[#4B131E] px-3 sm:px-5 py-2.5 text-lg sm:text-xl font-extrabold text-[#FFF8EC] transition hover:bg-[#611927] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-7 w-7 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Anterior</span>
              </button>

              {/* Huge Favorite Heart Button */}
              <button
                type="button"
                onClick={() => onToggleFavorite(currentViewerPhoto.id)}
                aria-pressed={currentViewerFav}
                className={`flex min-h-[66px] flex-1 max-w-sm items-center justify-center gap-3 rounded-2xl border-2 px-5 py-3 text-xl sm:text-2xl font-extrabold transition active:scale-[0.97] ${
                  currentViewerFav
                    ? 'border-[#FFE29B] bg-[#C4203B] text-[#FFFDF8] shadow-[0_0_24px_rgba(214,48,74,0.55)]'
                    : 'border-[#E5C072] bg-[#FAF0DE] text-[#6E1725] hover:bg-[#FFFDF8]'
                }`}
              >
                <Heart
                  className={`h-8 w-8 shrink-0 transition-transform ${
                    currentViewerFav
                      ? 'fill-[#FFFDF8] text-[#FFFDF8] scale-110'
                      : 'text-[#B82039]'
                  }`}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">
                  {currentViewerFav ? 'En favoritas' : 'Favorita'}
                </span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={viewer.index >= viewer.list.length - 1}
                aria-label="Foto siguiente"
                className="flex min-h-[64px] min-w-[68px] sm:min-w-[140px] items-center justify-center gap-2 rounded-2xl border-2 border-[#D9B46A]/60 bg-[#4B131E] px-3 sm:px-5 py-2.5 text-lg sm:text-xl font-extrabold text-[#FFF8EC] transition hover:bg-[#611927] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <span className="hidden sm:inline">Siguiente</span>
                <ChevronRight className="h-7 w-7 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
