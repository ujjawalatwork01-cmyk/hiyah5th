import React, { useEffect, useState } from 'react';
import { Camera, Heart, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS, PhotoAssetKey } from '../config/mediaAssets';
import { useMedia } from '../context/MediaContext';

export type FrameVariant =
  | 'polaroid'
  | 'circular'
  | 'magic-portrait'
  | 'daddy'
  | 'mumma'
  | 'finale';

interface StorybookPhotoFrameProps {
  assetKey: PhotoAssetKey;
  variant?: FrameVariant;
  caption?: string;
  aspectClass?: string;
  className?: string;
  objectPosition?: string;
}

/**
 * Displays Heithvi's real photographs with preserved aspect ratio, face-safe framing,
 * Polaroid/storybook styling, and a graceful illustrated fallback if the file hasn't
 * been placed in /public/assets/ or uploaded via Parent Studio yet.
 */
export const StorybookPhotoFrame: React.FC<StorybookPhotoFrameProps> = ({
  assetKey,
  variant = 'polaroid',
  caption,
  aspectClass,
  className = '',
  objectPosition = 'object-[50%_22%]',
}) => {
  const { getAssetUrl, openStudio } = useMedia();
  const asset = MEDIA_ASSETS[assetKey];
  const src = getAssetUrl(assetKey);
  const [imgError, setImgError] = useState(false);

  // Reset error whenever the resolved source URL changes (e.g. parent uploads photo)
  useEffect(() => {
    setImgError(false);
  }, [src]);

  const resolvedCaption = caption ?? asset.placeholderCaption;

  const renderFallback = () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF1F8] via-[#F7ECFF] to-[#E6F4FF] p-4 text-center">
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-[#E84393] shadow-sm">
        <Camera className="h-6 w-6" />
      </div>
      <p className="font-display text-sm font-semibold text-[#36213E] sm:text-base">
        {asset.label}
      </p>
      <p className="mt-0.5 text-[11px] font-medium text-[#664972]">
        {asset.defaultPath}
      </p>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openStudio();
        }}
        className="mt-2.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#E84393] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
      >
        <Sparkles className="h-3.5 w-3.5" />
        Add Real Photo
      </button>
    </div>
  );

  if (variant === 'circular') {
    return (
      <div
        className={`relative rounded-full bg-[#FFFDF9] p-2.5 sm:p-3 polaroid-shadow ring-4 ring-white/80 ${className}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FFF5FA]">
          {!imgError ? (
            <img
              src={src}
              alt={asset.label}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${objectPosition}`}
            />
          ) : (
            renderFallback()
          )}
        </div>
      </div>
    );
  }

  if (variant === 'daddy' || variant === 'mumma') {
    const borderGlow =
      variant === 'daddy'
        ? 'ring-[#FFD166]/80 bg-gradient-to-b from-[#FFFDF7] to-[#FFF6E5]'
        : 'ring-[#FFA6C9]/80 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F7]';

    return (
      <div
        className={`relative rounded-[26px] p-2.5 sm:p-3 polaroid-shadow ring-4 ${borderGlow} ${className}`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-[18px] bg-[#FFF5FA] ${
            aspectClass || 'aspect-[4/3]'
          }`}
        >
          {!imgError ? (
            <img
              src={src}
              alt={asset.label}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${objectPosition}`}
            />
          ) : (
            renderFallback()
          )}
        </div>
      </div>
    );
  }

  if (variant === 'finale') {
    return (
      <div
        className={`relative rounded-[28px] bg-[#FFFDF9] p-2.5 sm:p-3.5 polaroid-shadow ring-[5px] ring-[#FFE08A]/90 ${className}`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-[20px] bg-[#FFF4F9] ${
            aspectClass || 'aspect-[16/10]'
          }`}
        >
          {!imgError ? (
            <img
              src={src}
              alt={asset.label}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${objectPosition}`}
            />
          ) : (
            renderFallback()
          )}
        </div>
        <div className="mt-2 flex items-center justify-center gap-1.5 text-center">
          <Heart className="h-4 w-4 fill-[#E84393] text-[#E84393]" />
          <span className="font-display text-sm font-semibold text-[#36213E] sm:text-base">
            {resolvedCaption}
          </span>
          <Heart className="h-4 w-4 fill-[#E84393] text-[#E84393]" />
        </div>
      </div>
    );
  }

  // Default Polaroid or Magic Portrait
  return (
    <div
      className={`relative rounded-[24px] bg-[#FFFDF9] p-2.5 pb-4 sm:p-3.5 sm:pb-5 polaroid-shadow ring-2 ring-white/90 ${className}`}
    >
      {/* Cute pastel masking tape accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-sm bg-[#FFE082]/80 shadow-xs"
      />
      <div
        className={`relative w-full overflow-hidden rounded-[16px] bg-[#FFF5FA] ${
          aspectClass || 'aspect-[4/4.3]'
        }`}
      >
        {!imgError ? (
          <img
            src={src}
            alt={asset.label}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover ${objectPosition}`}
          />
        ) : (
          renderFallback()
        )}
      </div>
      {resolvedCaption && (
        <p className="mt-2.5 text-center font-display text-sm font-semibold text-[#5A3666] sm:text-base">
          {resolvedCaption}
        </p>
      )}
    </div>
  );
};
