import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useBirthdayAudio } from '../../context/AudioContext';
import { ButterflySvg, FloatingHeart, GardenFlower, TwinkleStar } from '../illustrations/Scenery';
import { StorybookPhotoFrame } from '../StorybookPhotoFrame';

interface Slide7LoveWorldProps {
  onNext: () => void;
}

export const Slide7LoveWorld: React.FC<Slide7LoveWorldProps> = ({ onNext }) => {
  const { playSfx } = useBirthdayAudio();

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF4DE] via-[#FFE5F1] to-[#F7E8FF] px-4 pt-15 pb-14 sm:px-8">
      {/* Gentle Floating Hearts, Stars & Butterflies */}
      <FloatingHeart className="animate-heart-float pointer-events-none absolute top-20 left-[7%] h-6 w-6" color="#FF7EB6" />
      <FloatingHeart
        className="animate-heart-float pointer-events-none absolute top-24 right-[9%] h-7 w-7"
        color="#FF5D9E"
      />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute bottom-20 left-[6%] h-6 w-6" color="#FFB830" />
      <div className="animate-butterfly pointer-events-none absolute top-24 right-[18%] hidden lg:block">
        <ButterflySvg wingColor="#FF99C8" accentColor="#FFE066" className="h-10 w-12" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Slide Title */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center font-display text-2xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-4xl"
        >
          Two People, One Little World of Love
        </motion.h2>

        {/* Two Heartwarming Photo Sections */}
        <div className="mt-3 grid w-full grid-cols-1 gap-4 sm:mt-6 md:grid-cols-2 md:gap-8">
          {/* SECTION 1: DADDY'S LITTLE PRINCESS */}
          <motion.article
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[265px] sm:max-w-[340px] lg:max-w-[380px]">
              {/* Hearts & Stars around Daddy Frame */}
              <TwinkleStar
                color="#FFB830"
                className="animate-twinkle pointer-events-none absolute -top-3 -left-3 z-20 h-7 w-7 sm:h-8 sm:w-8"
              />
              <FloatingHeart
                color="#FF6FA5"
                className="animate-float-gentle pointer-events-none absolute -top-2 -right-3 z-20 h-7 w-7"
              />
              <TwinkleStar
                color="#7ED6DF"
                className="animate-twinkle pointer-events-none absolute -bottom-2 -right-2 z-20 h-6 w-6"
              />

              <StorybookPhotoFrame
                assetKey="daddyDaughter"
                variant="daddy"
                aspectClass="aspect-[16/10] sm:aspect-[4/3]"
              />
            </div>

            <h3 className="mt-2.5 font-display text-lg font-bold tracking-wide text-[#B5651D] sm:mt-3 sm:text-xl">
              DADDY&apos;S LITTLE PRINCESS
            </h3>
            <p className="mt-0.5 max-w-sm text-sm font-bold text-[#4D3457] sm:text-base">
              Daddy&apos;s little girl, forever his biggest happiness. ❤️
            </p>
          </motion.article>

          {/* SECTION 2: MUMMA'S LITTLE WORLD */}
          <motion.article
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[265px] sm:max-w-[340px] lg:max-w-[380px]">
              {/* Soft Pink Flowers, Butterflies & Hearts around Mumma Frame */}
              <GardenFlower
                petalColor="#FFA6C9"
                centerColor="#FFE066"
                className="pointer-events-none absolute -top-4 -left-4 z-20 h-10 w-10 sm:h-11 sm:w-11"
              />
              <div className="animate-butterfly pointer-events-none absolute -top-4 -right-3 z-20">
                <ButterflySvg wingColor="#FF85B3" accentColor="#FFE66D" className="h-9 w-11" />
              </div>
              <FloatingHeart
                color="#E84393"
                className="animate-float-slow pointer-events-none absolute -bottom-2 -left-2 z-20 h-6 w-6"
              />
              <GardenFlower
                petalColor="#FFD1E8"
                centerColor="#FF85B3"
                className="pointer-events-none absolute -right-3 -bottom-3 z-20 h-9 w-9"
              />

              <StorybookPhotoFrame
                assetKey="mummyDaughter"
                variant="mumma"
                aspectClass="aspect-[16/10] sm:aspect-[4/3]"
              />
            </div>

            <h3 className="mt-2.5 font-display text-lg font-bold tracking-wide text-[#C9327B] sm:mt-3 sm:text-xl">
              MUMMA&apos;S LITTLE WORLD
            </h3>
            <p className="mt-0.5 max-w-sm text-sm font-bold text-[#4D3457] sm:text-base">
              Mumma&apos;s world is a little more magical because of you. ❤️
            </p>
          </motion.article>
        </div>

        {/* Gentle Continue Button */}
        <div className="mt-3 sm:mt-5">
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              onNext();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/90 px-6 py-2 font-display text-sm font-bold text-[#E84393] shadow-sm transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            One More Special Surprise
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
