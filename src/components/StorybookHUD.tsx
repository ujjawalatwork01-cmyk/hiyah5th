import React from 'react';
import { ImagePlus, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { SLIDE_META } from '../config/mediaAssets';
import { useBirthdayAudio } from '../context/AudioContext';
import { useMedia } from '../context/MediaContext';

interface StorybookHUDProps {
  currentSlide: number;
  totalSlides: number;
  onSelectSlide: (index: number) => void;
}

export const StorybookHUD: React.FC<StorybookHUDProps> = ({
  currentSlide,
  totalSlides,
  onSelectSlide,
}) => {
  const { isPlaying, isMuted, audioUnavailable, togglePlay, toggleMute, playSfx } =
    useBirthdayAudio();
  const { openStudio, isCustomUploaded } = useMedia();

  const formattedCurrent = String(currentSlide + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');
  const currentTitle = SLIDE_META[currentSlide]?.shortTitle ?? '';

  const handleMusicClick = async () => {
    if (audioUnavailable && !isCustomUploaded('birthdaySong')) {
      openStudio();
      return;
    }
    await togglePlay();
  };

  return (
    <>
      {/* Minimal Top Bar — strictly lightweight (< 12% mobile viewport height) */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Progress Indicator: clean unboxed typography */}
        <div className="pointer-events-auto flex items-center gap-2 text-xs font-bold tracking-wide text-[#36213E]/85 sm:text-sm">
          <span className="font-display tabular-nums text-[#E84393]">
            {formattedCurrent}/{formattedTotal}
          </span>
          <span aria-hidden="true" className="text-[#36213E]/35">
            ·
          </span>
          <span className="hidden font-semibold text-[#5B3D68] sm:inline">
            {currentTitle}
          </span>
        </div>

        {/* Right Floating Controls: Persistent Music + Parent Photos/Song Drawer */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Play / Pause Custom Birthday Song */}
          <button
            type="button"
            onClick={handleMusicClick}
            aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
            title={
              audioUnavailable && !isCustomUploaded('birthdaySong')
                ? 'Upload your birthday song'
                : isPlaying
                  ? 'Pause birthday song'
                  : 'Play birthday song'
            }
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 text-xs font-bold text-[#36213E] shadow-md shadow-[#5A2F66]/10 backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84393]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E84393] text-white">
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
            </span>
            <Music className={`h-3.5 w-3.5 text-[#E84393] ${isPlaying ? 'animate-bounce' : ''}`} />
            <span className="hidden whitespace-nowrap sm:inline">
              {isPlaying
                ? 'Song Playing'
                : audioUnavailable && !isCustomUploaded('birthdaySong')
                  ? 'Add Song'
                  : 'Play Song'}
            </span>
          </button>

          {/* Mute Toggle */}
          <button
            type="button"
            onClick={() => {
              toggleMute();
            }}
            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/85 text-[#5A3666] shadow-md shadow-[#5A2F66]/10 backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84393]"
          >
            {isMuted ? <VolumeX className="h-4.5 w-4.5 text-[#E84393]" /> : <Volume2 className="h-4.5 w-4.5" />}
          </button>

          {/* Discreet Parent Studio Trigger */}
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              openStudio();
            }}
            aria-label="Open parent photos and song uploader"
            title="Upload Heithvi's photos & birthday song"
            className="flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/80 px-3 text-xs font-bold text-[#5A3666] shadow-md shadow-[#5A2F66]/10 backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84393]"
          >
            <ImagePlus className="h-4 w-4 text-[#E84393]" />
            <span className="hidden whitespace-nowrap md:inline">Photos & Song</span>
          </button>
        </div>
      </header>

      {/* Desktop Right-Edge Navigation Dots */}
      <nav
        aria-label="Storybook slides"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:flex lg:right-6"
      >
        {SLIDE_META.map((slide, idx) => {
          const active = idx === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                playSfx('tap');
                onSelectSlide(idx);
              }}
              aria-label={`Go to slide ${idx + 1}: ${slide.shortTitle}`}
              aria-current={active ? 'step' : undefined}
              title={`${idx + 1}. ${slide.shortTitle}`}
              className="group flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#E84393]"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? 'h-4 w-4 bg-[#E84393] shadow-sm ring-4 ring-white/80'
                    : 'h-2.5 w-2.5 bg-[#36213E]/25 group-hover:scale-125 group-hover:bg-[#E84393]/70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Bottom Navigation Dots */}
      <nav
        aria-label="Storybook slides"
        className="fixed bottom-2.5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 shadow-sm backdrop-blur-md md:hidden"
      >
        {SLIDE_META.map((slide, idx) => {
          const active = idx === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                playSfx('tap');
                onSelectSlide(idx);
              }}
              aria-label={`Go to slide ${idx + 1}: ${slide.shortTitle}`}
              aria-current={active ? 'step' : undefined}
              className="flex h-6 w-5 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active ? 'h-2.5 w-5 bg-[#E84393]' : 'h-2 w-2 bg-[#36213E]/25'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};
