import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useMedia } from './MediaContext';

export type SfxKind = 'pop' | 'sparkle' | 'fanfare' | 'blow' | 'boing' | 'star' | 'hug' | 'tap';

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  audioUnavailable: boolean;
  hasInteracted: boolean;
  startMusic: () => Promise<void>;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  playSfx: (kind: SfxKind, pitchStep?: number) => void;
}

const BirthdayAudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { getAssetUrl } = useMedia();
  const songSrc = getAssetUrl('birthdaySong');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sfxCtxRef = useRef<AudioContext | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const getSfxContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    if (!sfxCtxRef.current) {
      try {
        sfxCtxRef.current = new AudioCtor();
      } catch {
        return null;
      }
    }
    if (sfxCtxRef.current.state === 'suspended') {
      sfxCtxRef.current.resume().catch(() => {});
    }
    return sfxCtxRef.current;
  }, []);

  // Create persistent single audio element once
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.72;
    audioRef.current = audio;

    const handlePlay = () => {
      setIsPlaying(true);
      setAudioUnavailable(false);
    };
    const handlePause = () => setIsPlaying(false);
    const handleCanPlay = () => setAudioUnavailable(false);
    const handleError = () => {
      setIsPlaying(false);
      setAudioUnavailable(true);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, []);

  // Update song source only when asset URL actually changes (e.g. parent uploads custom song)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const wasPlaying = !audio.paused;
    setAudioUnavailable(false);
    audio.src = songSrc;
    audio.load();
    if (wasPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [songSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = isMuted;
    }
  }, [isMuted]);

  const startMusic = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return;
    try {
      audio.muted = isMutedRef.current;
      await audio.play();
      setIsPlaying(true);
      setAudioUnavailable(false);
    } catch {
      // Missing /assets/birthday-song.mp3 or playback blocked — fail gracefully without console noise
      setIsPlaying(false);
      if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        setAudioUnavailable(true);
      }
    }
  }, []);

  const togglePlay = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      if (isMutedRef.current) {
        setIsMuted(false);
        audio.muted = false;
      }
      await audio.play();
      setIsPlaying(true);
      setAudioUnavailable(false);
    } catch {
      setIsPlaying(false);
      setAudioUnavailable(true);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const playSfx = useCallback(
    (kind: SfxKind, pitchStep = 0) => {
      if (isMutedRef.current) return;
      const ctx = getSfxContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const playTone = (
        freq: number,
        startOffset: number,
        duration: number,
        type: OscillatorType = 'sine',
        peakGain = 0.12,
        endFreq?: number
      ) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now + startOffset);
          if (endFreq) {
            osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOffset + duration);
          }
          gain.gain.setValueAtTime(0.001, now + startOffset);
          gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startOffset);
          osc.stop(now + startOffset + duration + 0.02);
        } catch {
          // Graceful no-op
        }
      };

      switch (kind) {
        case 'pop':
          playTone(320 + Math.random() * 140, 0, 0.09, 'sine', 0.16, 760);
          playTone(680, 0.02, 0.06, 'triangle', 0.09, 180);
          break;
        case 'sparkle':
          [587.33, 783.99, 1046.5, 1318.5].forEach((f, idx) =>
            playTone(f, idx * 0.055, 0.22, 'sine', 0.09)
          );
          break;
        case 'star': {
          const scale = [523.25, 587.33, 659.25, 783.99, 1046.5];
          const base = scale[pitchStep % scale.length];
          playTone(base, 0, 0.26, 'sine', 0.12);
          playTone(base * 1.5, 0.06, 0.28, 'triangle', 0.07);
          break;
        }
        case 'fanfare':
          [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
            playTone(f, idx * 0.09, idx === 3 ? 0.5 : 0.22, 'triangle', 0.12)
          );
          break;
        case 'boing':
          playTone(260, 0, 0.18, 'sine', 0.12, 520);
          playTone(520, 0.12, 0.16, 'sine', 0.08, 410);
          break;
        case 'blow': {
          // Soft airy whoosh + magical chime when candles go out
          try {
            const bufferSize = Math.floor(ctx.sampleRate * 0.42);
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
              data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(900, now);
            filter.frequency.exponentialRampToValueAtTime(320, now + 0.42);
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            noise.start(now);
          } catch {
            // Ignore noise errors
          }
          [659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) =>
            playTone(f, 0.28 + idx * 0.07, 0.3, 'sine', 0.09)
          );
          break;
        }
        case 'hug':
          [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((f, idx) =>
            playTone(f, idx * 0.07, 0.45, 'sine', 0.11)
          );
          break;
        case 'tap':
        default:
          playTone(520, 0, 0.08, 'sine', 0.08, 660);
          break;
      }
    },
    [getSfxContext]
  );

  return (
    <BirthdayAudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        audioUnavailable,
        hasInteracted,
        startMusic,
        togglePlay,
        toggleMute,
        playSfx,
      }}
    >
      {children}
    </BirthdayAudioContext.Provider>
  );
};

export function useBirthdayAudio(): AudioContextValue {
  const ctx = useContext(BirthdayAudioContext);
  if (!ctx) {
    throw new Error('useBirthdayAudio must be used within AudioProvider');
  }
  return ctx;
}
