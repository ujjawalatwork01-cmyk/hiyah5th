import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { BirthdayCakeSvg } from '../illustrations/BirthdayProps';
import { BabyDinoSvg, BunnySvg, PuppySvg, TeddyBearSvg } from '../illustrations/Characters';
import { PastelBalloon, SparklingFirework, TwinkleStar } from '../illustrations/Scenery';
import { StorybookPhotoFrame } from '../StorybookPhotoFrame';

interface Slide9GrandFinaleProps {
  onReplay: () => void;
}

export const Slide9GrandFinale: React.FC<Slide9GrandFinaleProps> = ({ onReplay }) => {
  const [hugCount, setHugCount] = useState(0);
  const { playSfx, startMusic } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleBigHug = () => {
    setHugCount((prev) => prev + 1);
    playSfx('hug');
    startMusic();
    triggerBurst('grand', 0.5, 0.45);
    setTimeout(() => triggerBurst('hearts', 0.3, 0.4), 220);
    setTimeout(() => triggerBurst('hearts', 0.7, 0.4), 420);
  };

  const handleReplay = () => {
    playSfx('sparkle');
    onReplay();
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFDDF0] via-[#F2E6FF] to-[#FFF2CF] px-4 pt-14 pb-13 sm:px-8">
      {/* Sparkling Fireworks */}
      <SparklingFirework color="#FFB830" className="pointer-events-none absolute top-14 left-[5%] h-20 w-20 sm:h-28 sm:w-28" delay="0s" />
      <SparklingFirework color="#FF6FA5" className="pointer-events-none absolute top-16 right-[6%] h-20 w-20 sm:h-28 sm:w-28" delay="1.1s" />
      <SparklingFirework color="#7ED6DF" className="pointer-events-none absolute bottom-24 left-[8%] hidden h-20 w-20 md:block" delay="1.9s" />
      <SparklingFirework color="#A29BFE" className="pointer-events-none absolute right-[9%] bottom-24 hidden h-20 w-20 md:block" delay="0.6s" />

      {/* Floating Balloons */}
      <div className="animate-float-slow pointer-events-none absolute top-24 left-[2%] hidden lg:block">
        <PastelBalloon color="#FF7EB6" highlight="#FFD6E7" className="h-24 w-16" />
      </div>
      <div className="animate-float-gentle pointer-events-none absolute top-28 right-[3%] hidden lg:block">
        <PastelBalloon color="#FFB830" highlight="#FFF0C2" className="h-24 w-16" />
      </div>

      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-20 left-[30%] h-5 w-5" color="#FFB830" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-22 right-[30%] h-5 w-5" color="#FF6FA5" />

      {/* Main Grand Finale Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Grand Birthday Headline */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display text-2xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.92)] sm:text-4xl lg:text-[2.65rem]"
        >
          HAPPY 5TH BIRTHDAY, LITTLE PRINCESS! ❤️
        </motion.h2>

        {/* Centerpiece Family Photo Flanked by All 4 Animal Friends + Cake */}
        <div className="relative mt-2.5 flex w-full items-end justify-center gap-2 sm:mt-4 sm:gap-4">
          {/* Left Pair: Teddy + Bunny (desktop/tablet) */}
          <div className="pointer-events-none hidden items-end md:flex">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.6, repeat: Infinity }}
              className="-mr-4 w-24 lg:w-28"
            >
              <TeddyBearSvg excited waving partyHat className="h-full w-full" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, delay: 0.3 }}
              className="w-20 lg:w-24"
            >
              <BunnySvg excited className="h-full w-full" />
            </motion.div>
          </div>

          {/* Highlighted Family Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[430px]"
          >
            <StorybookPhotoFrame
              assetKey="familyPhoto"
              variant="finale"
              caption={`Happy 5th Birthday, ${BIRTHDAY_GIRL_NAME}!`}
              aspectClass="aspect-[16/10]"
            />

            {/* Mini Animated Glowing Cake tucked on corner */}
            <div className="pointer-events-none absolute -right-5 -bottom-4 hidden w-20 sm:block lg:-right-8 lg:w-24">
              <BirthdayCakeSvg candlesLit className="h-full w-full drop-shadow-md" />
            </div>
          </motion.div>

          {/* Right Pair: Puppy + Baby Dino (desktop/tablet) */}
          <div className="pointer-events-none hidden items-end md:flex">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
              className="-mr-3 w-20 lg:w-24"
            >
              <PuppySvg excited className="h-full w-full" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.7, repeat: Infinity, delay: 0.45 }}
              className="w-24 lg:w-28"
            >
              <BabyDinoSvg excited className="h-full w-full" />
            </motion.div>
          </div>
        </div>

        {/* Mobile Compact Row of All 4 Friends + Mini Cake */}
        <div className="pointer-events-none mt-1.5 flex items-end justify-center gap-1 md:hidden">
          <TeddyBearSvg excited waving partyHat className="h-12 w-12" />
          <BunnySvg excited className="h-12 w-12" />
          <BirthdayCakeSvg candlesLit className="h-12 w-12" />
          <PuppySvg excited className="h-12 w-12" />
          <BabyDinoSvg excited className="h-12 w-12" />
        </div>

        {/* Emotional Supporting Blessing */}
        <div className="mt-2.5 max-w-2xl space-y-1 px-2 sm:mt-3.5">
          <p className="text-xs leading-relaxed font-bold text-[#4A2E57] sm:text-base">
            May your little world always be filled with big dreams, endless laughter, magical
            adventures and unlimited love.
          </p>
          <p className="font-display text-sm font-bold text-[#E84393] sm:text-lg">
            You are our greatest happiness. We love you endlessly, {BIRTHDAY_GIRL_NAME}!
          </p>
        </div>

        {/* Hug Confirmation Toast (Inline, Gentle) */}
        {hugCount > 0 && (
          <motion.p
            key={hugCount}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-1.5 font-display text-xs font-bold text-[#C9327B] sm:text-sm"
          >
            {hugCount === 1
              ? `Giant birthday hug sent to ${BIRTHDAY_GIRL_NAME}! 💖`
              : `${hugCount} giant birthday hugs & kisses sent to ${BIRTHDAY_GIRL_NAME}! 💖`}
          </motion.p>
        )}

        {/* Final Action Buttons */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:mt-4">
          <motion.button
            type="button"
            onClick={handleBigHug}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className="storybook-btn inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#E84393] px-7 py-3 font-display text-base font-bold text-white hover:bg-[#D63384] sm:px-8 sm:text-lg whitespace-nowrap"
          >
            <Heart className="h-5 w-5 fill-white" />
            SEND ME A BIG HUG! 💖
          </motion.button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 font-display text-sm font-bold text-[#5A3666] shadow-md shadow-[#5A2F66]/10 transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4 text-[#E84393]" />
            Replay Adventure
          </button>
        </div>
      </div>
    </section>
  );
};
