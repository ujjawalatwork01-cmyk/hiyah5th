/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ParentMediaStudio } from './components/ParentMediaStudio';
import { StorybookHUD } from './components/StorybookHUD';
import { Slide1Welcome } from './components/slides/Slide1Welcome';
import { Slide2Mystery } from './components/slides/Slide2Mystery';
import { Slide3BigReveal } from './components/slides/Slide3BigReveal';
import { Slide4WishGarden } from './components/slides/Slide4WishGarden';
import { Slide5FiveMagicYears } from './components/slides/Slide5FiveMagicYears';
import { Slide6FunZone } from './components/slides/Slide6FunZone';
import { Slide7LoveWorld } from './components/slides/Slide7LoveWorld';
import { Slide8SpecialSurprise } from './components/slides/Slide8SpecialSurprise';
import { Slide9GrandFinale } from './components/slides/Slide9GrandFinale';
import { SLIDE_META } from './config/mediaAssets';
import { AudioProvider } from './context/AudioContext';
import { CelebrationProvider } from './context/CelebrationContext';
import { MediaProvider, useMedia } from './context/MediaContext';

const TOTAL_SLIDES = SLIDE_META.length;
const TRANSITION_COOLDOWN_MS = 760;

const slideVariants = {
  enter: (direction: number) => ({
    y: direction >= 0 ? '100%' : '-100%',
    opacity: 0.45,
    scale: 0.98,
  }),
  center: {
    y: '0%',
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    y: direction >= 0 ? '-100%' : '100%',
    opacity: 0.45,
    scale: 0.98,
  }),
};

const StorybookDeck: React.FC = () => {
  const { isStudioOpen } = useMedia();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const isLockedRef = useRef(false);
  const unlockTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelResetRef = useRef<number | null>(null);

  const goToSlide = useCallback(
    (targetIndex: number, bypassCooldown = false) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
      if (clamped === currentSlide) return;
      if (!bypassCooldown && isLockedRef.current) return;

      isLockedRef.current = true;
      setDirection(clamped > currentSlide ? 1 : -1);
      setCurrentSlide(clamped);

      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      unlockTimerRef.current = window.setTimeout(() => {
        isLockedRef.current = false;
        wheelAccumRef.current = 0;
      }, TRANSITION_COOLDOWN_MS);
    },
    [currentSlide]
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const replayAdventure = useCallback(() => {
    goToSlide(0, true);
  }, [goToSlide]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (unlockTimerRef.current !== null) window.clearTimeout(unlockTimerRef.current);
      if (wheelResetRef.current !== null) window.clearTimeout(wheelResetRef.current);
    };
  }, []);

  // Mouse wheel navigation with inertia protection (1 slide max per gesture)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isStudioOpen) return;
      e.preventDefault();
      if (isLockedRef.current) return;

      wheelAccumRef.current += e.deltaY;
      if (wheelResetRef.current !== null) {
        window.clearTimeout(wheelResetRef.current);
      }
      wheelResetRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 160);

      if (Math.abs(wheelAccumRef.current) >= 34) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        goToSlide(currentSlide + dir);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentSlide, goToSlide, isStudioOpen]);

  // Touch vertical swipe navigation
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (isStudioOpen) return;
      const touch = e.touches[0];
      if (!touch) return;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isStudioOpen || !touchStartRef.current) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touchStartRef.current.y - touch.clientY;
      touchStartRef.current = null;

      // Require clear vertical gesture so playful taps in games never trigger a slide change
      if (Math.abs(dy) >= 52 && Math.abs(dy) > Math.abs(dx) * 1.25) {
        goToSlide(currentSlide + (dy > 0 ? 1 : -1));
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentSlide, goToSlide, isStudioOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isStudioOpen) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1, true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, isStudioOpen, nextSlide, prevSlide]);

  const renderSlide = (index: number) => {
    switch (index) {
      case 0:
        return <Slide1Welcome onStartAdventure={nextSlide} />;
      case 1:
        return <Slide2Mystery onNext={nextSlide} />;
      case 2:
        return <Slide3BigReveal onNext={nextSlide} />;
      case 3:
        return <Slide4WishGarden onNext={nextSlide} />;
      case 4:
        return <Slide5FiveMagicYears onNext={nextSlide} />;
      case 5:
        return <Slide6FunZone onNext={nextSlide} />;
      case 6:
        return <Slide7LoveWorld onNext={nextSlide} />;
      case 7:
        return <Slide8SpecialSurprise onNext={nextSlide} />;
      case 8:
      default:
        return <Slide9GrandFinale onReplay={replayAdventure} />;
    }
  };

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#FFF3F9]">
      {/* Persistent Minimal Storybook HUD (Progress, Music, Nav Dots, Parent Studio Trigger) */}
      <StorybookHUD
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onSelectSlide={(idx) => goToSlide(idx, true)}
      />

      {/* Full-Screen Single-Slide Stage */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.62,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 h-full w-full"
        >
          {renderSlide(currentSlide)}
        </motion.div>
      </AnimatePresence>

      {/* Discreet Parent Drawer for Uploading Real Photos & Custom Birthday Song */}
      <ParentMediaStudio />
    </main>
  );
};

export default function App() {
  return (
    <MediaProvider>
      <AudioProvider>
        <CelebrationProvider>
          <StorybookDeck />
        </CelebrationProvider>
      </AudioProvider>
    </MediaProvider>
  );
}
