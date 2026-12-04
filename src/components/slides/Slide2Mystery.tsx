import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { GiftBoxSvg } from '../illustrations/BirthdayProps';
import { BunnySvg, TeddyBearSvg } from '../illustrations/Characters';
import { FluffyCloud, TwinkleStar } from '../illustrations/Scenery';

interface Slide2MysteryProps {
  onNext: () => void;
}

const MYSTERY_CHOICES = [
  { id: 'rainbow', label: 'A Magic Rainbow Party?' },
  { id: 'icecream', label: 'An Ice Cream Mountain?' },
  { id: 'birthday', label: `${BIRTHDAY_GIRL_NAME}'s Special Day?` },
] as const;

export const Slide2Mystery: React.FC<Slide2MysteryProps> = ({ onNext }) => {
  const [revealed, setRevealed] = useState(false);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);
  const { playSfx, startMusic } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const handleGuess = (choiceId: string) => {
    setPickedChoice(choiceId);
    setRevealed(true);
    playSfx('fanfare');
    startMusic();
    triggerBurst('confetti', 0.5, 0.42);
    setTimeout(() => triggerBurst('stars', 0.35, 0.38), 180);
    setTimeout(() => triggerBurst('confetti', 0.65, 0.38), 320);
  };

  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#ECE2FF] via-[#FFE6F2] to-[#FFF2D8] px-5 pt-16 pb-14 sm:px-10">
      {/* Soft Clouds & Colorful Question Marks */}
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-14 left-[6%] w-32 opacity-80 sm:w-44" />
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-20 right-[8%] w-28 opacity-75 sm:w-40" />

      {!revealed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="animate-float-slow absolute top-[18%] left-[12%] font-display text-5xl font-bold text-[#E84393]/45 sm:text-6xl">
            ?
          </span>
          <span
            className="animate-float-gentle absolute top-[22%] right-[14%] font-display text-6xl font-bold text-[#7C6FF6]/45 sm:text-7xl"
            style={{ animationDelay: '0.6s' }}
          >
            ?
          </span>
          <span
            className="animate-float-slow absolute bottom-[22%] left-[18%] font-display text-4xl font-bold text-[#FFB830]/60 sm:text-5xl"
            style={{ animationDelay: '1.1s' }}
          >
            ?
          </span>
          <span
            className="animate-float-gentle absolute bottom-[20%] right-[18%] font-display text-5xl font-bold text-[#4CC9F0]/55 sm:text-6xl"
            style={{ animationDelay: '1.5s' }}
          >
            ?
          </span>
        </div>
      )}

      <TwinkleStar className="animate-twinkle pointer-events-none absolute top-28 left-[30%] h-6 w-6" color="#FFB830" />
      <TwinkleStar className="animate-twinkle pointer-events-none absolute bottom-28 right-[28%] h-6 w-6" color="#FF7EB6" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.85)] sm:text-4xl lg:text-5xl"
        >
          {revealed ? "YAAAAAY! IT'S YOUR BIRTHDAY!!!" : "Can you guess what's special today?"}
        </motion.h2>

        {/* Centerpiece Mystery Gift Box + Peeking Friends */}
        <div className="relative mt-4 flex items-end justify-center sm:mt-6">
          {/* Peeking Bunny Left */}
          <motion.div
            animate={revealed ? { y: [-4, -18, -4], rotate: [-6, 6, -6] } : { y: [0, -6, 0] }}
            transition={{ duration: revealed ? 1.1 : 3, repeat: Infinity }}
            className="pointer-events-none -mr-7 mb-2 w-20 sm:-mr-8 sm:w-28"
          >
            <BunnySvg excited={revealed} className="h-full w-full" />
          </motion.div>

          {/* Giant Mystery Box */}
          <motion.button
            type="button"
            onClick={() => !revealed && handleGuess('box')}
            aria-label="Tap mystery gift box to open"
            animate={
              revealed
                ? { scale: [1, 1.08, 1] }
                : { rotate: [-2.5, 2.5, -2.5], scale: [1, 1.03, 1] }
            }
            transition={{
              duration: revealed ? 0.55 : 1.7,
              repeat: revealed ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            className="relative z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E84393]"
          >
            <GiftBoxSvg
              opened={revealed}
              variant="mystery"
              className="h-44 w-44 sm:h-56 sm:w-56"
            />
          </motion.button>

          {/* Peeking Teddy Right */}
          <motion.div
            animate={revealed ? { y: [-4, -18, -4], rotate: [6, -6, 6] } : { y: [0, -5, 0] }}
            transition={{ duration: revealed ? 1.15 : 3.2, repeat: Infinity }}
            className="pointer-events-none -ml-7 mb-2 w-20 sm:-ml-8 sm:w-28"
          >
            <TeddyBearSvg excited={revealed} waving={revealed} partyHat className="h-full w-full" />
          </motion.div>
        </div>

        {/* Interactive Choices OR Big Birthday Reveal Banner */}
        <div className="mt-5 w-full sm:mt-6">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="choices"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {MYSTERY_CHOICES.map((choice, idx) => {
                  const colors = [
                    'bg-white/90 text-[#36213E] ring-2 ring-[#FF99C8] hover:bg-[#FFF0F7]',
                    'bg-white/90 text-[#36213E] ring-2 ring-[#9BF6FF] hover:bg-[#EFFCFF]',
                    'bg-white/90 text-[#36213E] ring-2 ring-[#FFD166] hover:bg-[#FFFBEB]',
                  ];
                  return (
                    <motion.button
                      key={choice.id}
                      type="button"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleGuess(choice.id)}
                      className={`min-h-[54px] rounded-2xl px-4 py-3 font-display text-base font-bold shadow-md shadow-[#5A2F66]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#E84393] ${colors[idx]}`}
                    >
                      {choice.label}
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="reveal"
                initial={{ opacity: 0, scale: 0.85, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="flex flex-col items-center"
              >
                <p className="max-w-lg rounded-3xl bg-white/85 px-6 py-3.5 font-display text-lg font-bold text-[#E84393] shadow-lg shadow-[#5A2F66]/10 sm:text-xl">
                  {pickedChoice === 'icecream'
                    ? `Ice cream AND cake — because today is ${BIRTHDAY_GIRL_NAME}'s 5th Birthday!`
                    : pickedChoice === 'rainbow'
                      ? `A rainbow party just for ${BIRTHDAY_GIRL_NAME}'s 5th Birthday!`
                      : `You guessed right! Today is all about ${BIRTHDAY_GIRL_NAME} turning 5!`}
                </p>

                <motion.button
                  type="button"
                  onClick={() => {
                    playSfx('sparkle');
                    onNext();
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="storybook-btn mt-5 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#E84393] px-7 py-3 font-display text-base font-bold text-white hover:bg-[#D63384] sm:text-lg whitespace-nowrap"
                >
                  <Sparkles className="h-5 w-5" />
                  SEE YOUR BIRTHDAY CAKE!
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
