import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Gift, Sparkles } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { GiftBoxSvg } from '../illustrations/BirthdayProps';
import { TeddyBearSvg } from '../illustrations/Characters';
import { FloatingHeart, TwinkleStar } from '../illustrations/Scenery';

interface Slide8SpecialSurpriseProps {
  onNext: () => void;
}

export const Slide8SpecialSurprise: React.FC<Slide8SpecialSurpriseProps> = ({ onNext }) => {
  const [unwrapped, setUnwrapped] = useState(false);
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleUnwrap = () => {
    if (unwrapped) return;
    setUnwrapped(true);
    playSfx('fanfare');
    triggerBurst('grand', 0.5, 0.45);
    setTimeout(() => triggerBurst('hearts', 0.5, 0.4), 300);
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#EAE0FF] via-[#FFE6F4] to-[#FFF2D8] px-5 pt-16 pb-14 sm:px-10">
      {/* Twinkling Stars & Floating Hearts */}
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-24 left-[14%] h-7 w-7" color="#FFB830" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-28 right-[16%] h-6 w-6" color="#FF6FA5" />
      <FloatingHeart className="animate-heart-float pointer-events-none absolute bottom-24 left-[18%] h-6 w-6" color="#FF85B3" />
      <FloatingHeart className="animate-heart-float pointer-events-none absolute right-[18%] bottom-28 h-7 w-7" color="#A29BFE" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-2xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-4xl lg:text-5xl"
        >
          {unwrapped
            ? `Our Most Precious Gift is YOU, ${BIRTHDAY_GIRL_NAME}!`
            : 'Pssst... Someone has a VERY SPECIAL GIFT for you!'}
        </motion.h2>

        {/* Centerpiece Gift Box & Heart-Holding Teddy Reveal */}
        <div className="relative mt-5 flex h-64 w-64 items-center justify-center sm:mt-7 sm:h-72 sm:w-72">
          {/* Revealed Heart-Holding Teddy emerging joyfully above the box */}
          <AnimatePresence>
            {unwrapped && (
              <motion.div
                initial={{ opacity: 0, y: 55, scale: 0.5 }}
                animate={{ opacity: 1, y: -38, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.12 }}
                className="pointer-events-none absolute z-20 w-44 sm:w-52"
              >
                <TeddyBearSvg holdingHeart excited partyHat className="h-full w-full drop-shadow-xl" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Giant Gift Box */}
          <motion.button
            type="button"
            onClick={handleUnwrap}
            aria-label="Unwrap your special birthday gift"
            animate={
              unwrapped
                ? { y: 42, scale: 0.88 }
                : { rotate: [-2, 2, -2], scale: [1, 1.04, 1] }
            }
            transition={
              unwrapped
                ? { type: 'spring', stiffness: 200, damping: 18 }
                : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E84393]"
          >
            <GiftBoxSvg opened={unwrapped} variant="special" className="h-52 w-52 sm:h-64 sm:w-64" />
          </motion.button>
        </div>

        {/* Unwrap CTA or Emotional Reveal Message */}
        <div className="mt-4 min-h-[120px] w-full max-w-xl sm:mt-6">
          <AnimatePresence mode="wait">
            {!unwrapped ? (
              <motion.div
                key="unwrap-btn"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={handleUnwrap}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="storybook-btn inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-[#E84393] px-8 py-3.5 font-display text-lg font-bold text-white hover:bg-[#D63384] sm:text-xl whitespace-nowrap"
                >
                  <Gift className="h-5 w-5" />
                  UNWRAP YOUR GIFT!
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="precious-message"
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                className="flex flex-col items-center"
              >
                <div className="rounded-3xl bg-white/90 px-6 py-4 shadow-lg shadow-[#5A2F66]/12 ring-2 ring-[#FFB830]/60">
                  <p className="font-display text-xl font-bold text-[#E84393] sm:text-2xl">
                    You are the most precious gift to everyone around you!
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={() => {
                    playSfx('sparkle');
                    onNext();
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="storybook-btn mt-5 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#E84393] px-7 py-3 font-display text-base font-bold text-white hover:bg-[#D63384] sm:text-lg whitespace-nowrap"
                >
                  <Sparkles className="h-5 w-5" />
                  The Grand Birthday Finale
                  <ArrowDown className="h-4.5 w-4.5" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
