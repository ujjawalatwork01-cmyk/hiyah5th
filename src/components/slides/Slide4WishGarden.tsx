import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { BabyDinoSvg, BunnySvg, PuppySvg, TeddyBearSvg } from '../illustrations/Characters';
import { ButterflySvg, FluffyCloud, GardenFlower } from '../illustrations/Scenery';

interface Slide4WishGardenProps {
  onNext: () => void;
}

interface GardenFriend {
  id: 'teddy' | 'bunny' | 'puppy' | 'dino';
  name: string;
  wish: string;
  accentBg: string;
  accentText: string;
}

const FRIENDS: GardenFriend[] = [
  {
    id: 'teddy',
    name: 'Teddy Bear',
    wish: 'Keep smiling, little sunshine!',
    accentBg: 'bg-[#FFF3E2]',
    accentText: 'text-[#A05218]',
  },
  {
    id: 'bunny',
    name: 'Bunny',
    wish: 'May your days be full of giggles!',
    accentBg: 'bg-[#FCEBFF]',
    accentText: 'text-[#8B3A9E]',
  },
  {
    id: 'puppy',
    name: 'Puppy',
    wish: 'Sending you lots of puppy kisses!',
    accentBg: 'bg-[#E8F6FF]',
    accentText: 'text-[#1F6EA3]',
  },
  {
    id: 'dino',
    name: 'Baby Dino',
    wish: `Have a ROAR-some birthday, ${BIRTHDAY_GIRL_NAME}!`,
    accentBg: 'bg-[#E4FBF0]',
    accentText: 'text-[#1C7C5B]',
  },
];

export const Slide4WishGarden: React.FC<Slide4WishGardenProps> = ({ onNext }) => {
  const [activeId, setActiveId] = useState<GardenFriend['id'] | null>(null);
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const activeFriend = FRIENDS.find((f) => f.id === activeId) ?? null;

  const handleFriendTap = (friend: GardenFriend, idx: number) => {
    setActiveId(friend.id);
    playSfx('boing');
    const nextVisited = new Set(visited);
    nextVisited.add(friend.id);
    setVisited(nextVisited);

    const originX = 0.2 + idx * 0.2;
    triggerBurst('stars', originX, 0.52);

    if (nextVisited.size === FRIENDS.length && visited.size < FRIENDS.length) {
      setTimeout(() => {
        playSfx('sparkle');
        triggerBurst('confetti', 0.5, 0.42);
      }, 260);
    }
  };

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#D7F0FF] via-[#EAFCEB] to-[#C8F4D8] px-4 pt-16 pb-14 sm:px-8">
      {/* Storybook Sky Clouds & Fluttering Butterflies */}
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-12 left-[5%] w-28 opacity-90 sm:w-40" />
      <FluffyCloud className="animate-drift-cloud pointer-events-none absolute top-16 right-[7%] w-24 opacity-85 sm:w-36" />

      <div className="animate-butterfly pointer-events-none absolute top-24 left-[18%] hidden sm:block">
        <ButterflySvg wingColor="#FF85B3" accentColor="#FFE066" className="h-10 w-12" />
      </div>
      <div
        className="animate-butterfly pointer-events-none absolute top-28 right-[20%] hidden sm:block"
        style={{ animationDelay: '1.6s' }}
      >
        <ButterflySvg wingColor="#A29BFE" accentColor="#9BF6FF" className="h-9 w-11" />
      </div>

      {/* Rolling Pastel Meadow Hills at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] overflow-hidden"
      >
        <div className="absolute -bottom-16 -left-[12%] h-56 w-[70%] rounded-[100%] bg-[#A5E8BE]/85" />
        <div className="absolute -right-[10%] -bottom-20 h-60 w-[68%] rounded-[100%] bg-[#8EE2B2]/85" />
        <GardenFlower petalColor="#FF99C8" className="absolute bottom-5 left-[8%] h-10 w-10" />
        <GardenFlower petalColor="#FFE066" centerColor="#FF7EB6" className="absolute bottom-8 left-[28%] h-8 w-8" />
        <GardenFlower petalColor="#BDB2FF" className="absolute right-[26%] bottom-7 h-9 w-9" />
        <GardenFlower petalColor="#FFADAD" className="absolute right-[8%] bottom-5 h-10 w-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <h2 className="font-display text-3xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-4xl lg:text-5xl">
          A Garden Full of Birthday Wishes
        </h2>
        <p className="mt-1.5 text-sm font-bold text-[#4A6156] sm:text-base">
          Tap each cute friend to hear their birthday wish for {BIRTHDAY_GIRL_NAME}!
        </p>

        {/* Wish Speech Bubble Stage */}
        <div className="mt-4 flex min-h-[76px] w-full max-w-xl items-center justify-center sm:mt-5">
          <AnimatePresence mode="wait">
            {activeFriend ? (
              <motion.div
                key={activeFriend.id}
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className={`rounded-3xl border-2 border-white px-6 py-3.5 shadow-lg shadow-[#2A5D45]/12 ${activeFriend.accentBg}`}
              >
                <p className="text-xs font-extrabold tracking-wide text-[#5B4766] uppercase">
                  {activeFriend.name} says:
                </p>
                <p className={`mt-0.5 font-display text-lg font-bold sm:text-2xl ${activeFriend.accentText}`}>
                  &ldquo;{activeFriend.wish}&rdquo;
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl bg-white/75 px-5 py-3 font-display text-base font-semibold text-[#5C456B] shadow-xs"
              >
                Tap Teddy, Bunny, Puppy, or Baby Dino below!
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Four Interactive Garden Friends */}
        <div className="mt-3 grid w-full max-w-4xl grid-cols-2 gap-3 sm:mt-5 sm:gap-5 md:grid-cols-4">
          {FRIENDS.map((friend, idx) => {
            const isSelected = activeId === friend.id;
            const isVisited = visited.has(friend.id);
            return (
              <motion.button
                key={friend.id}
                type="button"
                onClick={() => handleFriendTap(friend, idx)}
                whileHover={{ y: -6, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                animate={
                  isSelected
                    ? { y: [0, -14, 0, -8, 0] }
                    : { y: [0, -5, 0] }
                }
                transition={
                  isSelected
                    ? { duration: 0.7 }
                    : { duration: 2.8 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }
                }
                className={`group flex flex-col items-center rounded-3xl p-2.5 transition-all focus-visible:outline-2 focus-visible:outline-[#E84393] sm:p-4 ${
                  isSelected
                    ? 'bg-white/90 shadow-xl shadow-[#2B664A]/15 ring-4 ring-[#FFB830]'
                    : 'bg-white/60 shadow-md shadow-[#2B664A]/10 hover:bg-white/85'
                }`}
              >
                <div className="h-24 w-24 sm:h-32 sm:w-32 lg:h-36 lg:w-36">
                  {friend.id === 'teddy' && (
                    <TeddyBearSvg excited={isSelected} waving={isSelected} partyHat className="h-full w-full" />
                  )}
                  {friend.id === 'bunny' && (
                    <BunnySvg excited={isSelected} className="h-full w-full" />
                  )}
                  {friend.id === 'puppy' && (
                    <PuppySvg excited={isSelected} className="h-full w-full" />
                  )}
                  {friend.id === 'dino' && (
                    <BabyDinoSvg excited={isSelected} className="h-full w-full" />
                  )}
                </div>

                <span className="mt-1 font-display text-sm font-bold text-[#36213E] sm:text-base">
                  {friend.name}
                </span>
                <span className="text-[11px] font-bold text-[#4E6B5C]">
                  {isVisited ? 'Wish shared!' : 'Tap me!'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Subtle Next Prompt */}
        <div className="mt-4 sm:mt-6">
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              onNext();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/88 px-6 py-2 font-display text-sm font-bold text-[#E84393] shadow-md shadow-[#2B664A]/10 transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            {visited.size === FRIENDS.length ? 'All 4 Wishes Heard! Continue' : 'Continue Story'}
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
