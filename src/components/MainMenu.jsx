import { Film, Images, MailOpen, Sparkles } from 'lucide-react';
import Snowfall from './Snowfall';

export default function MainMenu({
  totalPhotos,
  favoritesCount,
  onOpenMovie,
  onOpenGallery,
  onOpenLetter,
}) {
  return (
    <main className="album-paper-bg relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-8 sm:px-10 sm:py-10 overflow-x-hidden">
      <Snowfall tone="gold" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center animate-fade-slide-up">
        {/* Header */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C99A45]/70 bg-[#FFFDF8]/90 px-5 py-2 shadow-sm">
          <Sparkles className="h-5 w-5 text-[#B8862D]" aria-hidden="true" />
          <span className="font-serif text-lg sm:text-xl font-bold text-[#7A1E2C]">
            Álbum Navideño
          </span>
          <Sparkles className="h-5 w-5 text-[#B8862D]" aria-hidden="true" />
        </div>

        <h1 className="mt-4 font-serif text-4xl sm:text-6xl md:text-[4.25rem] font-bold tracking-tight text-[#6E1725] leading-tight">
          Recuerdos de Ligia
        </h1>

        <div className="mt-4 h-[2px] w-44 sm:w-64 gold-divider" />

        <p className="mt-3 text-lg sm:text-2xl font-bold text-[#5C3A3F]">
          {totalPhotos} fotos llenas de cariño
          {favoritesCount > 0
            ? ` · ${favoritesCount} ${favoritesCount === 1 ? 'favorita' : 'favoritas'} ❤️`
            : ''}
        </p>

        {/* Two Giant Primary Buttons */}
        <div className="mt-6 sm:mt-9 grid w-full max-w-4xl grid-cols-1 md:grid-cols-[1.15fr_0.85fr] md:items-center gap-4 sm:gap-7">
          <button
            type="button"
            onClick={onOpenMovie}
            className="group relative flex min-h-[155px] sm:min-h-[210px] flex-col items-center justify-center rounded-[2rem] border-[3px] border-[#DFB664] bg-gradient-to-br from-[#962538] via-[#7A1E2C] to-[#56111C] p-6 sm:p-9 text-center text-[#FFFDF8] shadow-[0_20px_50px_rgba(110,23,37,0.32)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(110,23,37,0.42)] active:scale-[0.985] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C99A45]"
          >
            <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border border-[#F5DC96]/35" />
            <div className="mb-3.5 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E09E] to-[#C99A45] text-[#5B131F] shadow-lg transition-transform duration-200 group-hover:scale-105">
              <Film className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true" />
            </div>
            <span className="font-serif text-3xl sm:text-4xl font-bold leading-snug text-[#FFFBF2]">
              Ver Película de Recuerdos
            </span>
            <span className="mt-1.5 text-lg sm:text-xl font-semibold text-[#F8E2B0]">
              Presentación automática con música
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenGallery}
            className="group relative mx-auto w-[92%] md:w-full flex min-h-[130px] sm:min-h-[175px] flex-col items-center justify-center rounded-[1.75rem] border-[3px] border-[#C99A45] bg-gradient-to-br from-[#FFFDF8] via-[#FAF0DE] to-[#F3E1C2] p-5 sm:p-7 text-center text-[#5C1420] shadow-[0_18px_45px_rgba(92,20,32,0.14)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(92,20,32,0.22)] active:scale-[0.985] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7A1E2C]"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-[#C99A45]/45" />
            <div className="mb-3 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#7A1E2C] text-[#F8E2A6] shadow-lg border-2 border-[#D9A84E] transition-transform duration-200 group-hover:scale-105">
              <Images className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
            </div>
            <span className="font-serif text-2xl sm:text-[2rem] font-bold leading-snug text-[#6E1725]">
              Ver Todas las Fotos
            </span>
            <span className="mt-1.5 text-base sm:text-lg font-semibold text-[#5E3A3F]">
              Explora el álbum y tus favoritas ❤️
            </span>
          </button>
        </div>

        {/* Discreet button to re-read the Christmas letter */}
        <div className="mt-6 sm:mt-8">
          <button
            type="button"
            onClick={onOpenLetter}
            className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border-2 border-[#C99A45]/70 bg-[#FFFDF8]/85 px-7 py-3 text-lg sm:text-xl font-bold text-[#6E1725] shadow-sm transition hover:bg-[#FFFDF8] hover:border-[#7A1E2C]/60 active:scale-[0.98]"
          >
            <MailOpen className="h-6 w-6 text-[#9B6E21]" aria-hidden="true" />
            <span>Volver a leer la carta</span>
          </button>
        </div>
      </div>
    </main>
  );
}
