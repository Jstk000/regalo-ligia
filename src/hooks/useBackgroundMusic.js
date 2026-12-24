import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_VOLUME = 0.55;
const FADE_IN_MS = 900;
const FADE_OUT_MS = 450;

export function useBackgroundMusic() {
  const audioRef = useRef(null);
  const fadeFrameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(`${import.meta.env.BASE_URL}musica.mp3`);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const fadeVolume = useCallback(
    (audio, from, to, duration, onComplete) => {
      cancelFade();
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = progress * (2 - progress);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          if (onComplete) onComplete();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const play = useCallback(() => {
    const audio = ensureAudio();
    cancelFade();

    const startVol = audio.paused ? 0 : audio.volume;
    if (audio.paused) {
      audio.volume = 0;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeVolume(audio, startVol, TARGET_VOLUME, FADE_IN_MS);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      fadeVolume(audio, startVol, TARGET_VOLUME, FADE_IN_MS);
    }
  }, [cancelFade, ensureAudio, fadeVolume]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(false);
    if (audio.paused) return;

    fadeVolume(audio, audio.volume, 0, FADE_OUT_MS, () => {
      audio.pause();
    });
  }, [fadeVolume]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [cancelFade]);

  return {
    isPlaying,
    play,
    pause,
    toggle,
  };
}
