import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { FluffyCloud, TwinkleStar } from '../illustrations/Scenery';
import { StorybookPhotoFrame } from '../StorybookPhotoFrame';

interface Slide5FiveMagicYearsProps {
  onNext: () => void;
}

const MAGIC_STAR_MESSAGES = [
  'Five years of being awesome!',
  'Five years of spreading happiness!',
  'Five years of adorable smiles!',
  'Five years of magical adventures!',
  'And a lifetime of wonderful memories ahead!',
] as const;

export const Slide5FiveMagicYears: React.FC<Slide5FiveMagicYearsProps> = ({ onNext }) => {
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [litStars, setLitStars] = useState<Set<number>>(() => new Set());
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleStarTap = (index: number) => {
    setSelectedStar(index);
    playSfx('star', index);
    triggerBurst('stars', 0.55, 0.48);

    const next = new Set(litStars);
    next.add(index);
    setLitStars(next);

    if (next.size === MAGIC_STAR_MESSAGES.length && litStars.size < MAGIC_STAR_MESSAGES.length) {
      setTimeout(() => {
        playSfx('fanfare');
        triggerBurst('confetti', 0.5, 0.42);
      }, 280);
    }
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4E6FF] via-[#FFE5F1] to-[#FFF3D1] px-5 pt-16 pb-14 sm:px-10">
      {/* Ambient Dreamy Clouds & Sparkles */}
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-14 left-[4%] w-32 opacity-75 sm:w-44" />
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute bottom-12 right-[6%] w-36 opacity-70" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-24 right-[15%] h-6 w-6" color="#FFB830" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute bottom-24 left-[12%] h-5 w-5" color="#FF7EB6" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-10">
        {/* Highlighted Second Solo Photograph of Heithvi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center md:col-span-5"
        >
          <div className="w-[210px] rotate-1 sm:w-[270px] lg:w-[315px]">
            <StorybookPhotoFrame
              assetKey="girlSolo2"
              variant="polaroid"
              caption={`5 Magical Years of ${BIRTHDAY_GIRL_NAME}`}
              aspectClass="aspect-[4/4.5]"
            />
          </div>
        </motion.div>

        {/* Five Interactive Magic Stars Column */}
        <div className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
          <h2 className="font-display text-3xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-4xl lg:text-5xl">
            Five Years of Pure Magic
          </h2>
          <p className="mt-1.5 text-sm font-bold text-[#664972] sm:text-base">
            Tap all 5 glowing stars to open each birthday wish!
          </p>

          {/* 5 Big Tappable Animated Stars */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:mt-5 sm:gap-4 md:justify-start">
            {MAGIC_STAR_MESSAGES.map((_, idx) => {
              const isLit = litStars.has(idx);
              const isCurrent = selectedStar === idx;

              return (
                <motion.button
                  key={idx}
                  type="button"
                  onClick={() => handleStarTap(idx)}
                  whileHover={{ scale: 1.14, rotate: 6 }}
                  whileTap={{ scale: 0.92 }}
                  animate={
                    isCurrent
                      ? { scale: [1, 1.18, 1.06], rotate: [0, 10, -6, 0] }
                      : { y: [0, -4, 0] }
                  }
                  transition={
                    isCurrent
                      ? { duration: 0.45 }
                      : { duration: 2.2 + idx * 0.25, repeat: Infinity, ease: 'easeInOut' }
                  }
                  aria-label={`Reveal magic star ${idx + 1}`}
                  className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-shadow focus-visible:outline-2 focus-visible:outline-[#E84393] sm:h-16 sm:w-16 ${
                    isCurrent
                      ? 'bg-white shadow-lg shadow-[#FFB830]/40 ring-4 ring-[#FFB830]'
                      : isLit
                        ? 'bg-white/90 shadow-md shadow-[#FFB830]/25 ring-2 ring-[#FFD166]'
                        : 'bg-white/70 shadow-sm hover:bg-white/95'
                  }`}
                >
                  <TwinkleStar
                    color={isLit ? '#FFB830' : '#F4C983'}
                    className="h-10 w-10 sm:h-11 sm:w-11"
                  />
                  <span className="pointer-events-none absolute font-display text-sm font-bold text-[#6B3B00]">
                    {idx + 1}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Revealed Star Message Card */}
          <div className="mt-4 min-h-[84px] w-full max-w-lg sm:mt-5">
            <AnimatePresence mode="wait">
              {selectedStar !== null ? (
                <motion.div
                  key={selectedStar}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="rounded-3xl bg-white/90 px-6 py-4 shadow-lg shadow-[#5A2F66]/10 ring-2 ring-[#FFD166]/60"
                >
                  <p className="text-xs font-extrabold tracking-wide text-[#E84393] uppercase">
                    Star {selectedStar + 1} of 5
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#36213E] sm:text-2xl">
                    {MAGIC_STAR_MESSAGES[selectedStar]}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl bg-white/70 px-6 py-4 text-sm font-bold text-[#664972] sm:text-base"
                >
                  Tap Star 1 to start lighting up {BIRTHDAY_GIRL_NAME}&apos;s five sparkling years!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Progress & Continue */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <span className="font-display text-sm font-bold text-[#664972] tabular-nums">
              {litStars.size}/5 stars glowing
            </span>
            <button
              type="button"
              onClick={() => {
                playSfx('tap');
                onNext();
              }}
              className="storybook-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#E84393] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#D63384] sm:text-base whitespace-nowrap"
            >
              Play Birthday Games!
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
