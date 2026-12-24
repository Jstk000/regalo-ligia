import { useEffect, useState } from 'react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import Snowfall from './Snowfall';

export default function EnvelopeScreen({ initialOpened = false, onContinue }) {
  const [phase, setPhase] = useState(initialOpened ? 'letter' : 'closed');

  useEffect(() => {
    if (initialOpened) {
      setPhase('letter');
    }
  }, [initialOpened]);

  const handleOpenEnvelope = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('letter');
    }, 1050);
  };

  return (
    <main className="album-paper-bg relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-6 sm:px-8 sm:py-8 overflow-x-hidden">
      <Snowfall tone="gold" />

      {phase !== 'letter' ? (
        <section className="relative z-10 w-full max-w-[560px] flex flex-col items-center text-center animate-fade-slide-up">
          {/* Small festive header above envelope */}
          <div className="mb-5 sm:mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#C99A45]/60 bg-[#FFFDF8]/90 px-5 py-2 shadow-sm">
            <Sparkles className="h-5 w-5 text-[#B8862D]" aria-hidden="true" />
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#7A1E2C]">
              Un regalo de Navidad
            </span>
            <Sparkles className="h-5 w-5 text-[#B8862D]" aria-hidden="true" />
          </div>

          {/* Interactive 3D Red & Gold Envelope */}
          <button
            type="button"
            onClick={handleOpenEnvelope}
            aria-label="Abrir sobre de Navidad para mi abuela Ligia"
            className="envelope-scene group relative w-full aspect-[1.46/1] max-h-[62vh] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C99A45] rounded-3xl"
          >
            {/* Outer warm shadow & envelope body */}
            <div className="relative h-full w-full rounded-3xl bg-gradient-to-br from-[#9B2436] via-[#7A1E2C] to-[#56111C] shadow-[0_24px_60px_rgba(74,15,24,0.38)] border-[3px] border-[#D9A84E] overflow-visible transition-transform duration-300 group-hover:scale-[1.015] group-active:scale-[0.99]">
              {/* Inner antique gold border line */}
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#F0D18A]/55" />

              {/* Letter card peeking out smoothly when opening */}
              <div
                className={`envelope-letter-peek pointer-events-none absolute left-5 right-5 top-4 bottom-6 rounded-2xl bg-[#FFFDF8] border-2 border-[#D9A84E] shadow-lg flex flex-col items-center justify-start pt-5 px-5 ${
                  phase === 'opening'
                    ? '-translate-y-[42%] opacity-100 z-20'
                    : 'translate-y-4 opacity-0 z-0'
                }`}
              >
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#7A1E2C]">
                  Para mi amiga secreta Ligia...
                </span>
                <div className="mt-3 h-[2px] w-24 gold-divider" />
                <div className="mt-3 space-y-2 w-4/5 opacity-45">
                  <div className="h-2.5 rounded-full bg-[#C99A45]/60 w-full" />
                  <div className="h-2.5 rounded-full bg-[#C99A45]/45 w-5/6 mx-auto" />
                </div>
              </div>

              {/* Envelope folded side/bottom seams (SVG for razor-sharp geometry) */}
              <svg
                viewBox="0 0 600 410"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full rounded-3xl z-10"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="pocketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#862030" />
                    <stop offset="100%" stopColor="#5D131F" />
                  </linearGradient>
                  <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C99A45" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#F5DC96" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#C99A45" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                {/* Left & right inner fold shadows */}
                <polygon points="0,0 245,205 0,410" fill="#6A1725" opacity="0.55" />
                <polygon points="600,0 355,205 600,410" fill="#5D131F" opacity="0.6" />
                {/* Bottom pocket triangle */}
                <polygon points="0,410 300,192 600,410" fill="url(#pocketGrad)" />
                {/* Subtle gold seam accents */}
                <polyline
                  points="6,404 300,196 594,404"
                  fill="none"
                  stroke="url(#goldLine)"
                  strokeWidth="2.5"
                />
              </svg>

              {/* Top Triangular Envelope Flap (rotates open in 3D) */}
              <div
                className={`envelope-flap absolute inset-x-0 top-0 h-[56%] ${
                  phase === 'opening' ? 'envelope-flap-open z-10' : 'z-30'
                }`}
              >
                <svg
                  viewBox="0 0 600 230"
                  preserveAspectRatio="none"
                  className="h-full w-full rounded-t-[1.32rem] overflow-hidden drop-shadow-[0_10px_18px_rgba(40,6,12,0.45)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#A62A3D" />
                      <stop offset="100%" stopColor="#7A1E2C" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 600,0 300,224" fill="url(#flapGrad)" />
                  <polyline
                    points="6,4 300,220 594,4"
                    fill="none"
                    stroke="#E8C97E"
                    strokeWidth="4"
                  />
                </svg>

                {/* Antique Gold Wax Seal centered on flap tip */}
                <div
                  className={`absolute left-1/2 bottom-1 -translate-x-1/2 translate-y-1/3 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E09E] via-[#D4A143] to-[#9B6E21] shadow-[0_6px_18px_rgba(35,6,10,0.55)] border-2 border-[#FFF2C6] transition-opacity duration-300 ${
                    phase === 'opening' ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <Heart
                    className="h-8 w-8 sm:h-10 sm:w-10 text-[#6F1725] fill-[#6F1725]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Front inscription clearly readable below the wax seal */}
              <div className="pointer-events-none absolute inset-x-4 bottom-5 sm:bottom-8 z-20 flex flex-col items-center">
                <p className="font-serif text-3xl sm:text-[2.65rem] font-bold leading-tight text-[#FFF7E2] drop-shadow-[0_2px_10px_rgba(32,5,10,0.75)]">
                  Para mi abuela Ligia
                </p>
              </div>
            </div>
          </button>

          {/* Clear inviting tap CTA below the envelope */}
          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="animate-gentle-pulse mt-7 sm:mt-9 inline-flex min-h-[60px] items-center gap-3 rounded-full border-2 border-[#C99A45] bg-[#7A1E2C] px-8 py-3.5 text-xl sm:text-2xl font-extrabold text-[#FFF9EC] shadow-[0_10px_28px_rgba(122,30,44,0.28)] transition hover:bg-[#8E2436] active:scale-[0.98]"
          >
            <span>Toca el sobre para abrirlo</span>
          </button>
        </section>
      ) : (
        /* Opened Christmas Letter Card */
        <article className="relative z-10 w-full max-w-[760px] animate-fade-slide-up">
          <div className="relative rounded-[2rem] border-[3px] border-[#C99A45] bg-[#FFFDF8] px-6 py-6 sm:px-10 sm:py-8 md:px-12 md:py-8 shadow-[0_24px_65px_rgba(92,20,32,0.18)]">
            {/* Inner delicate gold frame */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[1.45rem] border border-[#D9B46A]/65" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Top festive crest */}
              <div className="mb-2.5 sm:mb-3 flex items-center justify-center gap-3">
                <span className="h-[2px] w-12 sm:w-20 gold-divider" />
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#7A1E2C] text-[#F5DC96] shadow-md border-2 border-[#D9A84E]">
                  <Heart className="h-5 w-5 sm:h-6 sm:w-6 fill-[#F5DC96]" aria-hidden="true" />
                </div>
                <span className="h-[2px] w-12 sm:w-20 gold-divider" />
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-[2.85rem] font-bold text-[#7A1E2C] leading-tight">
                Para mi amiga secreta Ligia,
              </h1>

              <div className="mt-4 sm:mt-5 space-y-3.5 sm:space-y-4 max-w-[62ch] text-xl sm:text-2xl md:text-[1.55rem] font-semibold leading-relaxed text-[#2D181B]">
                <p>
                  Esta Navidad quise regalarte este álbum hecho con todo mi cariño,
                  para que siempre tengas cerca estos momentos tan lindos que
                  atesoramos contigo.
                </p>
                <p>
                  Gracias por tu cariño, tus abrazos y por dejarnos llenos de
                  recuerdos inolvidables. ¡Te quiero muchísimo y que tengas una muy
                  Feliz Navidad!
                </p>
              </div>

              <div className="mt-5 sm:mt-6">
                <p className="font-serif italic text-2xl sm:text-3xl font-bold text-[#7A1E2C]">
                  Con todo mi amor,
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#54121C] mt-0.5">
                  Tu nieto favorito ❤️
                </p>
              </div>

              <div className="mt-6 sm:mt-7 w-full max-w-md">
                <button
                  type="button"
                  onClick={onContinue}
                  className="w-full min-h-[64px] sm:min-h-[72px] inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-[#E5C072] bg-gradient-to-b from-[#8F2335] to-[#6E1725] px-7 py-3.5 text-2xl sm:text-[1.7rem] font-extrabold text-[#FFFDF8] shadow-[0_14px_32px_rgba(110,23,37,0.35)] transition hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Ver mis recuerdos</span>
                  <ArrowRight className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}
