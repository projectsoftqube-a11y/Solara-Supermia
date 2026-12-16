"use client";

import { youtubeShort } from "@/lib/use-youtube-short";

/**
 * The 9:16 iframe plus the poster that covers it until the first frame plays.
 * The poster is the play button: with reduced motion (no autoplay) it shows a
 * play icon, and a click always plays with sound. Styling of the outer frame
 * is left to the caller.
 */
export function YouTubeShortFrame({
  videoId,
  title,
  mounted,
  attachIframe,
  onIframeLoad,
  ready,
  started,
  onPlay,
  showPlayIcon,
}: {
  videoId: string;
  title: string;
  mounted: boolean;
  attachIframe: (el: HTMLIFrameElement | null) => void;
  onIframeLoad: () => void;
  ready: boolean;
  started: boolean;
  onPlay: () => void;
  showPlayIcon: boolean;
}) {
  const { src, poster, posterFallback } = youtubeShort(videoId);

  return (
    <div className="relative aspect-9/16 w-full">
      {mounted && (
        <iframe
          ref={attachIframe}
          src={src}
          onLoad={onIframeLoad}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      )}

      {!started && (
        <button
          type="button"
          onClick={onPlay}
          disabled={!ready}
          aria-label={`Play video with sound: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer disabled:cursor-progress"
        >
          {/* A plain <img>: a remote YouTube thumbnail with an onError
              fallback, which next/image cannot do. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src !== posterFallback) img.src = posterFallback;
            }}
            // YouTube answers a missing thumbnail with a 120x90 grey
            // placeholder instead of an error: treat that as a failure too.
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth <= 120 && img.src !== posterFallback) img.src = posterFallback;
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-slate-950/25" />
          {showPlayIcon && (
            <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#FF6A55] shadow-lg transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" aria-hidden>
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          )}
        </button>
      )}
    </div>
  );
}
