import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Gift, RotateCcw, Sparkles, Star } from 'lucide-react';
import { BIRTHDAY_GIRL_NAME } from '../../config/mediaAssets';
import { useBirthdayAudio } from '../../context/AudioContext';
import { useCelebration } from '../../context/CelebrationContext';
import { GiftBoxSvg } from '../illustrations/BirthdayProps';
import { FluffyCloud, GardenFlower, PastelBalloon, PastelRainbow, TwinkleStar } from '../illustrations/Scenery';

interface Slide6FunZoneProps {
  onNext: () => void;
}

type MiniGameId = 'balloons' | 'stars' | 'gift';

/* -------------------------------------------------------------------------- */
/* GAME 1: POP THE BALLOONS                                                   */
/* -------------------------------------------------------------------------- */
interface FloatingBalloon {
  id: number;
  x: number; // % from left (10..84)
  y: number; // % from bottom (-15..112)
  speed: number;
  color: string;
  highlight: string;
  swayOffset: number;
}

interface PopFlash {
  id: number;
  x: number;
  y: number;
  color: string;
}

const BALLOON_PALETTE = [
  { color: '#FF7EB6', highlight: '#FFD6E7' },
  { color: '#7ED6DF', highlight: '#DFF9FC' },
  { color: '#FFB830', highlight: '#FFF2C2' },
  { color: '#A29BFE', highlight: '#ECE9FF' },
  { color: '#55EFC4', highlight: '#DCFFF4' },
  { color: '#FF9F89', highlight: '#FFE1D9' },
];

const PopBalloonsGame: React.FC = () => {
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();
  const nextIdRef = useRef(1);
  const [poppedCount, setPoppedCount] = useState(0);
  const [flashes, setFlashes] = useState<PopFlash[]>([]);
  const [balloons, setBalloons] = useState<FloatingBalloon[]>(() =>
    Array.from({ length: 6 }).map((_, idx) => {
      const palette = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
      return {
        id: nextIdRef.current++,
        x: 10 + ((idx * 14) % 76),
        y: 8 + idx * 14,
        speed: 0.42 + (idx % 3) * 0.14,
        color: palette.color,
        highlight: palette.highlight,
        swayOffset: idx * 1.1,
      };
    })
  );

  const spawnBalloon = useCallback((): FloatingBalloon => {
    const palette = BALLOON_PALETTE[Math.floor(Math.random() * BALLOON_PALETTE.length)];
    return {
      id: nextIdRef.current++,
      x: 10 + Math.random() * 76,
      y: -14,
      speed: 0.42 + Math.random() * 0.28,
      color: palette.color,
      highlight: palette.highlight,
      swayOffset: Math.random() * Math.PI * 2,
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBalloons((prev) => {
        const moved = prev
          .map((b) => ({
            ...b,
            y: b.y + b.speed * 1.45,
          }))
          .filter((b) => b.y < 112);

        while (moved.length < 7) {
          moved.push(spawnBalloon());
        }
        return moved;
      });
    }, 55);

    return () => window.clearInterval(timer);
  }, [spawnBalloon]);

  const handlePop = (balloon: FloatingBalloon) => {
    playSfx('pop');
    setBalloons((prev) => [...prev.filter((b) => b.id !== balloon.id), spawnBalloon()]);
    setFlashes((prev) => [...prev.slice(-6), { id: balloon.id, x: balloon.x, y: balloon.y, color: balloon.color }]);

    setTimeout(() => {
      setFlashes((prev) => prev.filter((f) => f.id !== balloon.id));
    }, 450);

    setPoppedCount((prev) => {
      const next = prev + 1;
      if (next % 5 === 0) {
        playSfx('sparkle');
        triggerBurst('confetti', balloon.x / 100, 0.5);
      }
      return next;
    });
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-[#CBEAFF] via-[#EAF6FF] to-[#FFF2FA] ring-4 ring-white/85">
      <div className="z-10 flex items-center justify-between px-4 py-2.5 sm:px-5">
        <span className="font-display text-sm font-bold text-[#36213E] sm:text-base">
          Tap the floating balloons to pop them!
        </span>
        <span className="font-display text-sm font-bold text-[#E84393] tabular-nums sm:text-base">
          Popped: {poppedCount}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <FluffyCloud className="pointer-events-none absolute top-4 left-4 w-24 opacity-75" />
        <FluffyCloud className="pointer-events-none absolute top-8 right-6 w-20 opacity-65" />

        {balloons.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => handlePop(b)}
            aria-label="Pop balloon"
            style={{
              left: `${b.x}%`,
              bottom: `${b.y}%`,
              transform: `translate3d(${Math.sin(b.y / 12 + b.swayOffset) * 8}px, 0, 0)`,
            }}
            className="absolute flex h-24 w-16 cursor-pointer items-center justify-center transition-transform active:scale-125 sm:h-28 sm:w-20"
          >
            <PastelBalloon color={b.color} highlight={b.highlight} className="h-full w-full drop-shadow-sm" />
          </button>
        ))}

        {flashes.map((f) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 1, scale: 0.5 }}
            animate={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.42 }}
            style={{ left: `${f.x}%`, bottom: `${f.y + 5}%` }}
            className="pointer-events-none absolute font-display text-lg font-bold"
          >
            <span style={{ color: f.color }}>POP!</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* GAME 2: CATCH THE STARS                                                    */
/* -------------------------------------------------------------------------- */
interface CatchableStar {
  id: number;
  x: number;
  y: number;
  color: string;
}

const STAR_GOAL = 5;

const CatchStarsGame: React.FC = () => {
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();
  const starIdRef = useRef(1);
  const [caught, setCaught] = useState(0);
  const [stars, setStars] = useState<CatchableStar[]>([]);

  const makeStar = useCallback((): CatchableStar => {
    const colors = ['#FFD166', '#FFE66D', '#FF9F1C', '#FF85B3', '#7ED6DF'];
    return {
      id: starIdRef.current++,
      x: 12 + Math.random() * 72,
      y: 16 + Math.random() * 62,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }, []);

  useEffect(() => {
    if (caught >= STAR_GOAL) {
      setStars([]);
      return;
    }

    setStars([makeStar(), makeStar(), makeStar()]);
    const interval = window.setInterval(() => {
      setStars((prev) => {
        const next = prev.length >= 4 ? prev.slice(1) : [...prev];
        next.push(makeStar());
        return next;
      });
    }, 1500);

    return () => window.clearInterval(interval);
  }, [caught, makeStar]);

  const handleCatch = (star: CatchableStar) => {
    playSfx('star', caught);
    triggerBurst('stars', star.x / 100, 0.5);
    setStars((prev) => [...prev.filter((s) => s.id !== star.id), makeStar()]);
    setCaught((prev) => {
      const next = prev + 1;
      if (next === STAR_GOAL) {
        playSfx('fanfare');
        triggerBurst('confetti', 0.5, 0.45);
      }
      return next;
    });
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-[#4B3475] via-[#6B4B9E] to-[#986DC2] text-white ring-4 ring-white/85">
      <div className="z-10 flex items-center justify-between px-4 py-2.5 sm:px-5">
        <span className="font-display text-sm font-bold text-[#FFF7D6] sm:text-base">
          Tap the twinkling stars to catch them!
        </span>
        <span className="font-display text-sm font-bold text-[#FFD166] tabular-nums sm:text-base">
          Stars: {Math.min(caught, STAR_GOAL)} / {STAR_GOAL}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {/* Soft background dots */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40">
          <span className="absolute top-6 left-[18%] h-1.5 w-1.5 rounded-full bg-white" />
          <span className="absolute top-16 left-[52%] h-2 w-2 rounded-full bg-[#FFE66D]" />
          <span className="absolute top-12 right-[22%] h-1.5 w-1.5 rounded-full bg-white" />
          <span className="absolute bottom-14 left-[32%] h-1.5 w-1.5 rounded-full bg-white" />
          <span className="absolute right-[18%] bottom-16 h-2 w-2 rounded-full bg-[#FF99C8]" />
        </div>

        <AnimatePresence>
          {caught < STAR_GOAL ? (
            stars.map((star) => (
              <motion.button
                key={star.id}
                type="button"
                initial={{ scale: 0, opacity: 0, rotate: -30 }}
                animate={{ scale: [0.95, 1.15, 0.95], opacity: 1, rotate: [0, 12, -12, 0] }}
                exit={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                onClick={() => handleCatch(star)}
                aria-label="Catch shining star"
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#FFD166] sm:h-20 sm:w-20"
              >
                <TwinkleStar color={star.color} className="h-14 w-14 drop-shadow-[0_0_12px_rgba(255,214,102,0.85)] sm:h-16 sm:w-16" />
              </motion.button>
            ))
          ) : (
            <motion.div
              key="stars-won"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col items-center justify-center px-6 text-center"
            >
              <div className="mb-2 flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <TwinkleStar key={i} color="#FFD166" className="h-8 w-8 sm:h-10 sm:w-10" />
                ))}
              </div>
              <p className="font-display text-2xl font-bold text-[#FFF8D6] sm:text-3xl">
                Yaaay, {BIRTHDAY_GIRL_NAME}! You caught all 5 stars!
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F1E4FF]">
                You are the brightest little star in the whole sky!
              </p>
              <button
                type="button"
                onClick={() => {
                  playSfx('sparkle');
                  setCaught(0);
                }}
                className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FFD166] px-6 py-2.5 font-display text-sm font-bold text-[#36213E] shadow-md transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Catch More Stars
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* GAME 3: FIND THE HIDDEN GIFT                                               */
/* -------------------------------------------------------------------------- */
interface HidingSpot {
  id: string;
  label: string;
  missText: string;
}

const HIDING_SPOTS: HidingSpot[] = [
  { id: 'cloud', label: 'Fluffy Cloud', missText: 'Hehe! Just soft clouds here — try another!' },
  { id: 'flower', label: 'Magic Flower', missText: 'Only sweet flower petals here — keep looking!' },
  { id: 'rainbow', label: 'Rainbow Arch', missText: 'A shiny rainbow! Peek somewhere else!' },
  { id: 'mushroom', label: 'Fairy Mushroom', missText: 'Giggle! A tiny fairy lives here — try again!' },
  { id: 'teacup', label: 'Party Teacup', missText: 'Yummy pretend tea! Where is the gift?' },
  { id: 'castle', label: 'Princess Castle', missText: 'Almost there! Peek at another magical spot!' },
];

const SpotIllustration: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'cloud':
      return <FluffyCloud className="h-14 w-20 drop-shadow-sm" />;
    case 'flower':
      return <GardenFlower petalColor="#FF85B3" centerColor="#FFD166" className="h-14 w-14" />;
    case 'rainbow':
      return <PastelRainbow className="h-14 w-20" />;
    case 'mushroom':
      return (
        <svg viewBox="0 0 80 74" className="h-14 w-14" aria-hidden="true">
          <rect x="28" y="38" width="24" height="28" rx="10" fill="#FFF3DF" stroke="#8F572B" strokeWidth="2.5" />
          <path d="M10 42 C10 14 70 14 70 42 Z" fill="#FF6FA5" stroke="#B62D68" strokeWidth="2.5" />
          <circle cx="28" cy="28" r="5" fill="#FFF" />
          <circle cx="48" cy="24" r="6" fill="#FFF" />
          <circle cx="56" cy="36" r="4" fill="#FFF" />
        </svg>
      );
    case 'teacup':
      return (
        <svg viewBox="0 0 84 70" className="h-14 w-16" aria-hidden="true">
          <path d="M58 26 C72 26 72 46 58 46" stroke="#A29BFE" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M16 20 H60 V42 C60 54 48 60 38 60 C28 60 16 54 16 42 Z" fill="#BDE7FF" stroke="#4D7EA8" strokeWidth="2.5" />
          <ellipse cx="38" cy="62" rx="28" ry="6" fill="#FFE082" stroke="#C5882B" strokeWidth="2" />
          <circle cx="38" cy="38" r="5" fill="#FF85B3" />
        </svg>
      );
    case 'castle':
    default:
      return (
        <svg viewBox="0 0 84 78" className="h-14 w-16" aria-hidden="true">
          <rect x="18" y="34" width="48" height="36" rx="6" fill="#F5D7FF" stroke="#8B5CA8" strokeWidth="2.5" />
          <rect x="12" y="24" width="16" height="46" rx="4" fill="#FFD1E8" stroke="#8B5CA8" strokeWidth="2.5" />
          <rect x="56" y="24" width="16" height="46" rx="4" fill="#FFD1E8" stroke="#8B5CA8" strokeWidth="2.5" />
          <polygon points="10,25 20,8 30,25" fill="#FF7EB6" stroke="#8B5CA8" strokeWidth="2" />
          <polygon points="54,25 64,8 74,25" fill="#FF7EB6" stroke="#8B5CA8" strokeWidth="2" />
          <polygon points="32,34 42,14 52,34" fill="#FFD166" stroke="#8B5CA8" strokeWidth="2" />
          <path d="M35 70 V52 C35 46 49 46 49 52 V70 Z" fill="#A29BFE" />
        </svg>
      );
  }
};

const FindHiddenGiftGame: React.FC = () => {
  const { playSfx } = useBirthdayAudio();
  const { triggerBurst } = useCelebration();

  const [secretIndex, setSecretIndex] = useState<number>(() =>
    Math.floor(Math.random() * HIDING_SPOTS.length)
  );
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [found, setFound] = useState(false);
  const [hint, setHint] = useState(`A special birthday gift is hiding! Tap an object to peek!`);

  const handleSpotClick = (spot: HidingSpot, idx: number) => {
    if (found) return;
    if (idx === secretIndex) {
      setFound(true);
      setHint(`YAAAAY! ${BIRTHDAY_GIRL_NAME} found the hidden birthday gift!`);
      playSfx('fanfare');
      triggerBurst('confetti', 0.5, 0.5);
    } else {
      playSfx('boing');
      setChecked((prev) => {
        const next = new Set(prev);
        next.add(spot.id);
        return next;
      });
      setHint(spot.missText);
    }
  };

  const resetRound = () => {
    playSfx('sparkle');
    setSecretIndex(Math.floor(Math.random() * HIDING_SPOTS.length));
    setChecked(new Set());
    setFound(false);
    setHint('Ooh, it hid in a brand new place! Tap to find it!');
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-b from-[#FFF1F8] via-[#F4ECFF] to-[#E6FBF0] p-3.5 ring-4 ring-white/85 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-bold text-[#36213E] sm:text-base">{hint}</p>
        {found && (
          <button
            type="button"
            onClick={resetRound}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#E84393] px-4 py-1.5 font-display text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Hide Again
          </button>
        )}
      </div>

      <div className="my-auto grid grid-cols-3 gap-2.5 pt-2 sm:gap-4">
        {HIDING_SPOTS.map((spot, idx) => {
          const isSecretFound = found && idx === secretIndex;
          const isCheckedMiss = checked.has(spot.id);

          return (
            <motion.button
              key={spot.id}
              type="button"
              onClick={() => handleSpotClick(spot, idx)}
              whileHover={!found ? { scale: 1.05, y: -3 } : undefined}
              whileTap={!found ? { scale: 0.94 } : undefined}
              animate={
                isSecretFound
                  ? { scale: [1, 1.12, 1.04], rotate: [0, -4, 4, 0] }
                  : isCheckedMiss
                    ? { opacity: 0.55 }
                    : { opacity: 1 }
              }
              className={`flex min-h-[92px] flex-col items-center justify-center rounded-2xl p-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#E84393] sm:min-h-[112px] ${
                isSecretFound
                  ? 'bg-[#FFF9DB] shadow-lg ring-4 ring-[#FFB830]'
                  : 'bg-white/80 shadow-sm hover:bg-white'
              }`}
            >
              {isSecretFound ? (
                <GiftBoxSvg opened variant="mystery" className="h-16 w-16 sm:h-20 sm:w-20" />
              ) : (
                <SpotIllustration id={spot.id} />
              )}
              <span className="mt-1 font-display text-xs font-bold text-[#36213E] sm:text-sm">
                {isSecretFound ? 'Found It!' : spot.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 6 MAIN CONTAINER                                                     */
/* -------------------------------------------------------------------------- */
export const Slide6FunZone: React.FC<Slide6FunZoneProps> = ({ onNext }) => {
  const [activeGame, setActiveGame] = useState<MiniGameId>('balloons');
  const { playSfx } = useBirthdayAudio();

  const tabs: { id: MiniGameId; label: string; icon: React.ReactNode }[] = [
    { id: 'balloons', label: 'Pop Balloons', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'stars', label: 'Catch Stars', icon: <Star className="h-4 w-4" /> },
    { id: 'gift', label: 'Find the Gift', icon: <Gift className="h-4 w-4" /> },
  ];

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#DCEEFF] via-[#F2E9FF] to-[#FFE7F3] px-4 pt-15 pb-13 sm:px-8">
      <div className="relative z-10 mx-auto flex h-full max-h-[680px] w-full max-w-4xl flex-col items-center justify-center">
        <h2 className="text-center font-display text-3xl leading-tight font-bold text-[#36213E] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-4xl">
          The Birthday Fun Zone
        </h2>

        {/* Segmented Mini-Game Switcher */}
        <div
          role="tablist"
          aria-label="Birthday mini-games"
          className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-white/75 p-1.5 shadow-sm backdrop-blur-xs"
        >
          {tabs.map((tab) => {
            const active = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playSfx('tap');
                  setActiveGame(tab.id);
                }}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 font-display text-sm font-bold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#E84393] text-white shadow-sm'
                    : 'text-[#5A3666] hover:bg-white/90 hover:text-[#36213E]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Game Stage */}
        <div className="mt-3 w-full flex-1 min-h-[290px] sm:mt-4 sm:min-h-[340px]">
          {activeGame === 'balloons' && <PopBalloonsGame />}
          {activeGame === 'stars' && <CatchStarsGame />}
          {activeGame === 'gift' && <FindHiddenGiftGame />}
        </div>

        {/* Continue Button */}
        <div className="mt-3 flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              onNext();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/90 px-6 py-2 font-display text-sm font-bold text-[#E84393] shadow-sm transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            See Who Loves You Most
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
