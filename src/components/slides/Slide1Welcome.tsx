import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { TeddyBearSvg } from '../illustrations/Characters';
import { FluffyCloud, PastelBalloon, PastelRainbow, TwinkleStar } from '../illustrations/Scenery';
import { StorybookPhotoFrame } from '../StorybookPhotoFrame';

interface Slide1WelcomeProps {
  onStartAdventure: () => void;
}

export const Slide1Welcome: React.FC<Slide1WelcomeProps> = ({ onStartAdventure }) => {
  const { startMusic, playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleOpenSurprise = async () => {
    playSfx('fanfare');
    triggerBurst('confetti', 0.5, 0.55);
    await startMusic();
    onStartAdventure();
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#CBE8FF] via-[#FFE5F3] to-[#FFF5D6] px-5 pt-16 pb-14 sm:px-10 md:px-14">
      {/* Layered Storybook Sky Decorations */}
      <PastelRainbow className="pointer-events-none absolute -top-6 left-1/2 w-[340px] -translate-x-1/2 opacity-65 sm:w-[540px] lg:w-[680px]" />

      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-14 left-[4%] w-28 sm:w-44" />
      <FluffyCloud
        className="animate-drift-cloud pointer-events-none absolute top-20 right-[6%] w-24 sm:w-40"
        opacity={0.82}
      />
      <FluffyCloud
        className="animate-drift-cloud pointer-events-none absolute bottom-16 left-[12%] hidden w-36 md:block"
        opacity={0.75}
      />

      {/* Floating Pastel Balloons */}
      <div className="animate-float-slow pointer-events-none absolute top-24 left-[5%] hidden sm:block">
        <PastelBalloon color="#FF85B3" highlight="#FFD6E7" className="h-24 w-16 lg:h-28 lg:w-20" />
      </div>
      <div
        className="animate-float-gentle pointer-events-none absolute top-28 right-[8%] hidden sm:block"
        style={{ animationDelay: '0.8s' }}
      >
        <PastelBalloon color="#7ED6DF" highlight="#D8F8FC" className="h-24 w-16 lg:h-28 lg:w-20" />
      </div>
      <div
        className="animate-float-slow pointer-events-none absolute bottom-20 right-[12%] hidden lg:block"
        style={{ animationDelay: '1.4s' }}
      >
        <PastelBalloon color="#B5A4FF" highlight="#EAE4FF" className="h-24 w-16" />
      </div>

      {/* Twinkling Stars */}
      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-24 left-[28%] h-6 w-6" color="#FFB830" />
      <TwinkleStar
        className="animate-twinkle pointer-events-none absolute top-32 right-[26%] h-5 w-5"
        color="#FF7EB6"
      />
      <TwinkleStar
        className="animate-twinkle pointer-events-none absolute bottom-24 left-[22%] h-5 w-5"
        color="#7ED6DF"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
        {/* Photo & Waving Teddy Visual Column */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center md:col-span-5"
        >
          <div className="relative w-[205px] -rotate-2 sm:w-[260px] lg:w-[295px]">
            <StorybookPhotoFrame
              assetKey="girlSolo1"
              variant="polaroid"
              caption={`${BIRTHDAY_GIRL_NAME} · Our Little Superstar`}
              aspectClass="aspect-[4/4.3]"
            />
            {/* Cute Waving Teddy Bear nestled beside the Polaroid */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-10 -bottom-6 w-24 sm:-right-14 sm:-bottom-8 sm:w-32 lg:w-36"
            >
              <TeddyBearSvg waving partyHat className="h-full w-full drop-shadow-md" />
            </motion.div>
          </div>
        </motion.div>

        {/* Greeting & CTA Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left"
        >
          <p className="font-display text-base font-bold tracking-wide text-[#E84393] sm:text-lg">
            A Fairytale 5th Birthday Story for {BIRTHDAY_GIRL_NAME}
          </p>

          <h1 className="mt-1.5 font-display text-4xl leading-[1.08] font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-5xl lg:text-6xl">
            Hey, Little Superstar!
          </h1>

          <p className="mt-3 max-w-md text-base font-bold text-[#5C3D6B] sm:text-xl">
            A magical surprise is waiting just for you, {BIRTHDAY_GIRL_NAME}!
          </p>

          <div className="mt-6 sm:mt-8">
            <motion.button
              type="button"
              onClick={handleOpenSurprise}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="storybook-btn inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-[#E84393] px-7 py-3.5 font-display text-lg font-bold tracking-wide text-white hover:bg-[#D63384] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#36213E] sm:px-9 sm:text-xl whitespace-nowrap"
            >
              <Sparkles className="h-5 w-5" />
              OPEN YOUR SURPRISE!
            </motion.button>
          </div>

          <p className="mt-4 text-xs font-bold text-[#664972]/80 sm:text-sm">
            Tap the button to start the music and begin your adventure
          </p>
        </motion.div>
      </div>
    </section>
  );
};
