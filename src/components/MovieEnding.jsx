import { Heart, Images, Music, RotateCcw, Sparkles, VolumeX, Home } from 'lucide-react';
import Snowfall from './Snowfall';

export default function MovieEnding({
  isMusicPlaying,
  onToggleMusic,
  onReplay,
  onGoToGallery,
  onBackToMenu,
}) {
  return (
    <main className="velvet-bg relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-8 sm:px-10 text-center text-[#FFF8EC] overflow-x-hidden">
      <Snowfall tone="light" />

      <section className="relative z-10 w-full max-w-3xl flex flex-col items-center animate-fade-slide-up">
        {/* Golden Christmas Heart Crest */}
        <div className="mb-6 sm:mb-8 flex items-center justify-center gap-4">
          <span className="h-[2px] w-16 sm:w-28 gold-divider" />
          <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-[3px] border-[#F4DA91] bg-gradient-to-br from-[#9E283B] to-[#5E1320] shadow-[0_0_45px_rgba(232,201,126,0.38)]">
            <Heart className="h-10 w-10 sm:h-12 sm:w-12 fill-[#F8E2A6] text-[#F8E2A6]" aria-hidden="true" />
          </div>
          <span className="h-[2px] w-16 sm:w-28 gold-divider" />
        </div>

        {/* Emotional Closing Title */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-[4.25rem] font-bold leading-tight text-[#FFF8E6] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
          Gracias por tantos recuerdos.
          <span className="mt-2 block text-[#F6DA8D]">
            ¡Feliz Navidad, Ligia!
          </span>
        </h1>

        <div className="mt-5 inline-flex items-center gap-2 text-lg sm:text-2xl font-semibold text-[#F5E4C3]">
          <Sparkles className="h-5 w-5 text-[#F6DA8D]" aria-hidden="true" />
          <span>Con todo nuestro amor</span>
          <Sparkles className="h-5 w-5 text-[#F6DA8D]" aria-hidden="true" />
        </div>

        {/* Two Giant Action Buttons */}
        <div className="mt-9 sm:mt-12 grid w-full max-w-2xl grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <button
            type="button"
            onClick={onReplay}
            className="flex min-h-[76px] sm:min-h-[84px] items-center justify-center gap-3 rounded-2xl border-2 border-[#FFF2C9] bg-gradient-to-b from-[#EECA7A] to-[#C89438] px-7 py-4 text-2xl sm:text-[1.7rem] font-extrabold text-[#3D0D15] shadow-[0_14px_35px_rgba(0,0,0,0.38)] transition hover:brightness-105 active:scale-[0.98]"
          >
            <RotateCcw className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" aria-hidden="true" />
            <span>Ver de nuevo</span>
          </button>

          <button
            type="button"
            onClick={onGoToGallery}
            className="flex min-h-[76px] sm:min-h-[84px] items-center justify-center gap-3 rounded-2xl border-2 border-[#E5C072] bg-[#FFFBF2] px-7 py-4 text-2xl sm:text-[1.7rem] font-extrabold text-[#6E1725] shadow-[0_14px_35px_rgba(0,0,0,0.35)] transition hover:bg-white active:scale-[0.98]"
          >
            <Images className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" aria-hidden="true" />
            <span>Ir a la galería</span>
          </button>
        </div>

        {/* Subtle Secondary Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#E5C072]/60 bg-[#4A121D]/85 px-6 py-2.5 text-lg font-bold text-[#FFF4DC] transition hover:bg-[#611826]"
          >
            {isMusicPlaying ? (
              <Music className="h-5 w-5 text-[#F6DA8D]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-5 w-5 text-[#D9B46A]" aria-hidden="true" />
            )}
            <span>{isMusicPlaying ? 'Música: Sí' : 'Música: No'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#E5C072]/50 bg-[#3B0E17]/80 px-6 py-2.5 text-lg font-bold text-[#F5E4C3] transition hover:bg-[#521521]"
          >
            <Home className="h-5 w-5 text-[#F6DA8D]" aria-hidden="true" />
            <span>Volver al menú</span>
          </button>
        </div>
      </section>
    </main>
  );
}
