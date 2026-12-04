import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Music, RotateCcw, Upload, X } from 'lucide-react';
import {
  BIRTHDAY_GIRL_NAME,
  MEDIA_ASSETS,
  MediaAssetKey,
  PHOTO_ASSET_KEYS,
} from '../config/mediaAssets';
import { useBirthdayAudio } from '../context/AudioContext';
import { useMedia } from '../context/MediaContext';

export const ParentMediaStudio: React.FC = () => {
  const {
    isStudioOpen,
    closeStudio,
    getAssetUrl,
    isCustomUploaded,
    getFileName,
    uploadAsset,
    resetAsset,
    resetAllAssets,
  } = useMedia();
  const { isPlaying, togglePlay, startMusic } = useBirthdayAudio();

  const fileInputRefs = useRef<Partial<Record<MediaAssetKey, HTMLInputElement | null>>>({});

  const handleFileChange = async (key: MediaAssetKey, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadAsset(key, file);
    if (key === 'birthdaySong') {
      // Automatically start playing her newly uploaded song so parents can verify right away
      setTimeout(() => {
        startMusic();
      }, 150);
    }
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {isStudioOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-label="Parent Media Studio"
          onWheel={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeStudio}
            className="fixed inset-0 bg-[#36213E]/40 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-[88dvh] w-full flex-col rounded-t-3xl bg-[#FFFDF9] shadow-2xl sm:h-full sm:max-w-md sm:rounded-none sm:rounded-l-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#36213E]/10 px-5 py-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#36213E]">
                  {BIRTHDAY_GIRL_NAME}&apos;s Photos & Song
                </h2>
                <p className="text-xs font-medium text-[#664972]">
                  Upload her 5 real photos & birthday song here — saved in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={closeStudio}
                aria-label="Close panel"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE9F4] text-[#36213E] transition-transform hover:scale-105 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Media List */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {/* Custom Birthday Song Section */}
              <section>
                <h3 className="mb-2.5 font-display text-sm font-bold text-[#E84393]">
                  Custom Birthday Song
                </h3>
                <div className="rounded-2xl border border-[#36213E]/10 bg-[#FFF5FA] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E84393] text-white shadow-sm">
                        <Music className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#36213E]">
                          {MEDIA_ASSETS.birthdaySong.label}
                        </p>
                        <p className="truncate text-xs text-[#664972]">
                          {isCustomUploaded('birthdaySong')
                            ? getFileName('birthdaySong')
                            : MEDIA_ASSETS.birthdaySong.defaultPath}
                        </p>
                      </div>
                    </div>
                    {isCustomUploaded('birthdaySong') && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                  </div>

                  <input
                    ref={(el) => {
                      fileInputRefs.current.birthdaySong = el;
                    }}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleFileChange('birthdaySong', e)}
                    className="hidden"
                  />

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current.birthdaySong?.click()}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E84393] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#D63384] whitespace-nowrap"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {isCustomUploaded('birthdaySong') ? 'Change Song' : 'Upload Audio File'}
                    </button>

                    <button
                      type="button"
                      onClick={() => togglePlay()}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#36213E]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#36213E] hover:bg-[#FFF0F7] whitespace-nowrap"
                    >
                      {isPlaying ? 'Pause' : 'Test Play'}
                    </button>

                    {isCustomUploaded('birthdaySong') && (
                      <button
                        type="button"
                        onClick={() => resetAsset('birthdaySong')}
                        aria-label="Reset birthday song"
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#36213E]/15 bg-white text-[#664972] hover:text-[#E84393]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </section>

              {/* 5 Real Photographs Section */}
              <section>
                <h3 className="mb-2.5 font-display text-sm font-bold text-[#E84393]">
                  Five Original Photographs
                </h3>
                <div className="space-y-3">
                  {PHOTO_ASSET_KEYS.map((key) => {
                    const meta = MEDIA_ASSETS[key];
                    const uploaded = isCustomUploaded(key);
                    const fileName = getFileName(key);
                    const url = getAssetUrl(key);

                    return (
                      <div
                        key={key}
                        className="flex items-center gap-3 rounded-2xl border border-[#36213E]/10 bg-white p-3"
                      >
                        {/* Thumbnail Preview */}
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#FFF0F7]">
                          <img
                            src={url}
                            alt={meta.label}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.display = 'none';
                            }}
                            onLoad={(e) => {
                              (e.currentTarget as HTMLImageElement).style.display = 'block';
                            }}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-semibold text-[#36213E] truncate">
                            {meta.label}
                          </p>
                          <p className="text-[11px] font-medium text-[#664972] truncate">
                            {uploaded && fileName ? fileName : meta.slideLabel}
                          </p>
                        </div>

                        <input
                          ref={(el) => {
                            fileInputRefs.current[key] = el;
                          }}
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileChange(key, e)}
                          className="hidden"
                        />

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => fileInputRefs.current[key]?.click()}
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#FFE5F2] px-3 py-1.5 text-xs font-bold text-[#B8256E] transition-colors hover:bg-[#FFD4EB] whitespace-nowrap"
                          >
                            <Upload className="h-3.5 w-3.5" />
                            {uploaded ? 'Swap' : 'Upload'}
                          </button>

                          {uploaded && (
                            <button
                              type="button"
                              onClick={() => resetAsset(key)}
                              aria-label={`Reset ${meta.label}`}
                              className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-[#36213E]/10 text-[#664972] hover:text-[#E84393]"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#36213E]/10 bg-[#FFF9FC] px-5 py-3.5">
              <button
                type="button"
                onClick={() => resetAllAssets()}
                className="text-xs font-bold text-[#664972] hover:text-[#E84393]"
              >
                Reset to /assets defaults
              </button>
              <button
                type="button"
                onClick={closeStudio}
                className="min-h-[42px] rounded-full bg-[#36213E] px-5 py-2 text-xs font-bold text-white transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                Back to Storybook
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
