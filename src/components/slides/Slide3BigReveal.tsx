import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Flame, RotateCcw, Wind } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { BirthdayCakeSvg, GiantNumberFiveSvg } from '../illustrations/BirthdayProps';
import { PastelBalloon, TwinkleStar } from '../illustrations/Scenery';

interface Slide3BigRevealProps {
  onNext: () => void;
}

export const Slide3BigReveal: React.FC<Slide3BigRevealProps> = ({ onNext }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowSmoke(true);
    playSfx('blow');
    triggerBurst('confetti', 0.5, 0.45);
    setTimeout(() => triggerBurst('stars', 0.5, 0.35), 260);
  };

  const handleRelight = () => {
    playSfx('sparkle');
    setShowSmoke(false);
    setCandlesLit(true);
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF3C7] via-[#FFE4F2] to-[#E2F0FF] px-5 pt-16 pb-14 sm:px-10">
      {/* Floating Celebratory Balloons */}
      <div className="animate-float-slow pointer-events-none absolute top-20 left-[6%] hidden sm:block">
        <PastelBalloon color="#FF6FA5" highlight="#FFD4E5" className="h-24 w-16 lg:h-28 lg:w-20" />
      </div>
      <div
        className="animate-float-gentle pointer-events-none absolute top-24 right-[7%] hidden sm:block"
        style={{ animationDelay: '0.7s' }}
      >
        <PastelBalloon color="#FFB830" highlight="#FFF0C2" className="h-24 w-16 lg:h-28 lg:w-20" />
      </div>
      <div
        className="animate-float-slow pointer-events-none absolute bottom-16 left-[10%] hidden md:block"
        style={{ animationDelay: '1.2s' }}
      >
        <PastelBalloon color="#7ED6DF" highlight="#DFF9FC" className="h-24 w-16" />
      </div>
      <div
        className="animate-float-gentle pointer-events-none absolute bottom-16 right-[10%] hidden md:block"
        style={{ animationDelay: '0.4s' }}
      >
        <PastelBalloon color="#A29BFE" highlight="#E7E5FF" className="h-24 w-16" />
      </div>

      {/* Sparkles */}
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-24 left-[24%] h-6 w-6" color="#FFB830" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-28 right-[24%] h-6 w-6" color="#FF6FA5" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Main Headline */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display text-3xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-5xl"
        >
          HOORAY! YOU ARE TURNING 5!
        </motion.h2>
        <p className="mt-1 font-display text-base font-semibold text-[#E84393] sm:text-lg">
          Make a big birthday wish, {BIRTHDAY_GIRL_NAME}!
        </p>

        {/* Giant Number 5 + Interactive 5-Candle Cake */}
        <div className="mt-3 flex flex-col items-center justify-center gap-2 sm:mt-5 sm:flex-row sm:gap-8">
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block"
          >
            <GiantNumberFiveSvg className="h-36 w-32 lg:h-44 lg:w-40 drop-shadow-md" />
          </motion.div>

          <motion.button
            type="button"
            onClick={candlesLit ? handleBlowCandles : handleRelight}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label={candlesLit ? 'Tap cake to blow out the five candles' : 'Tap cake to light candles again'}
            className="relative cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-[#E84393]"
          >
            {/* Mobile compact number 5 beside cake */}
            <div className="pointer-events-none absolute -top-4 -left-7 sm:hidden">
              <GiantNumberFiveSvg className="h-20 w-16" />
            </div>

            <BirthdayCakeSvg
              candlesLit={candlesLit}
              showSmoke={showSmoke}
              className="h-52 w-56 sm:h-64 sm:w-68 lg:h-72 lg:w-76 drop-shadow-lg"
            />
          </motion.button>
        </div>

        {/* Action Button or Magical Wish Message */}
        <div className="mt-4 min-h-[104px] w-full max-w-xl sm:mt-5">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.div
                key="blow-cta"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={handleBlowCandles}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="storybook-btn inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-[#E84393] px-8 py-3.5 font-display text-lg font-bold text-white hover:bg-[#D63384] sm:text-xl whitespace-nowrap"
                >
                  <Wind className="h-5 w-5" />
                  Tap to blow the candles!
                </motion.button>
                <p className="mt-2.5 text-xs font-bold text-[#664972] sm:text-sm">
                  Count all 5 glowing candles and tap to blow them out!
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="wish-granted"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="flex flex-col items-center"
              >
                <div className="rounded-3xl bg-white/88 px-6 py-3.5 shadow-lg shadow-[#5A2F66]/10">
                  <p className="font-display text-lg font-bold text-[#E84393] sm:text-xl">
                    Woohoo! Your magical wish is flying up to the stars, {BIRTHDAY_GIRL_NAME}!
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleRelight}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-white/90 px-5 py-2.5 font-display text-sm font-bold text-[#5A3666] shadow-sm transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
                  >
                    <Flame className="h-4 w-4 text-[#FF9F1C]" />
                    <RotateCcw className="h-3.5 w-3.5" />
                    Light Again
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tap');
                      onNext();
                    }}
                    className="storybook-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#E84393] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[#D63384] sm:text-base whitespace-nowrap"
                  >
                    Meet Your Garden Friends
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
