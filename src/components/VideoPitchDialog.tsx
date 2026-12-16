"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Play, Volume2, VolumeX, X } from "lucide-react";

import { YouTubeShortFrame } from "@/components/YouTubeShortFrame";
import {
  COFFEE_TALK_VIDEO_ID,
  WELCOME_MODAL_EVENT,
  usePrefersReducedMotion,
  useYouTubeShort,
} from "@/lib/use-youtube-short";

/**
 * The two-panel pitch dialog shared by the welcome modal and the Christmas
 * offer modal: the "Coffee Talk" Short on the left (autoplays muted while
 * open), the pitch passed in as children on the right.
 *
 * - Desktop and tablet: a centred dialog.
 * - Phones (≤767px): a bottom sheet; the video loads only if the visitor taps
 *   the poster, which the children place where they want via `phoneVideo`.
 *
 * Built on <dialog>: focus is trapped and restored, Escape closes it and the
 * page behind is inert. YouTube loads only once the dialog has opened.
 */

const VIDEO_TITLE = "Coffee Talk: a dentist shows a friend how Solara runs his front desk";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };
export const track = (event: string) => (window as DataLayerWindow).dataLayer?.push({ event });

/** A self-hosted 9:16 video, used instead of the Coffee Talk Short. */
export type PitchVideo = { src: string; poster: string; title: string };

export function VideoPitchDialog({
  open,
  onClose,
  titleId,
  descId,
  trackPrefix,
  video,
  phoneVideoLabel = "Two dentists, one missed-calls problem",
  children,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  descId: string;
  /** Analytics event prefix, e.g. "welcome_modal". */
  trackPrefix: string;
  /** Self-hosted video; the Coffee Talk YouTube Short when left out. */
  video?: PitchVideo;
  /** Second line of the phone "Watch the short video" button. */
  phoneVideoLabel?: string;
  children: (phoneVideo: ReactNode) => ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const [everOpened, setEverOpened] = useState(false); // keeps the iframe once loaded
  if (open && !everOpened) setEverOpened(true);
  const [isPhone, setIsPhone] = useState(false);
  const [phoneVideo, setPhoneVideo] = useState(false); // phone: visitor chose to watch
  const reducedMotion = usePrefersReducedMotion();

  const mounted = everOpened && (!isPhone || phoneVideo);
  const player = useYouTubeShort({
    mounted: mounted && !video,
    active: open && (!isPhone || phoneVideo),
    autoplay: !reducedMotion || phoneVideo,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keep the native dialog in step with state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Start focus on Close, not inside the YouTube iframe, where Escape
      // would never reach the dialog.
      closeButton.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Lock page scroll while open (the home page also runs Lenis, which
  // `data-lenis-prevent` on the dialog keeps out), and let other players on
  // the page (the home page Coffee Talk section) pause, so two videos never
  // play at once.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent(WELCOME_MODAL_EVENT, { detail: true }));
    return () => {
      html.style.overflow = prev;
      window.dispatchEvent(new CustomEvent(WELCOME_MODAL_EVENT, { detail: false }));
    };
  }, [open]);

  const phoneSlot = isPhone ? (
    <div className="mt-5">
      {phoneVideo ? (
        <div className="mx-auto w-[min(100%,240px)] overflow-hidden rounded-[20px] bg-slate-950">
          {video ? (
            <NativeVideo video={video} active={open} autoplay sound />
          ) : (
            <YouTubeShortFrame
              videoId={COFFEE_TALK_VIDEO_ID}
              title={VIDEO_TITLE}
              mounted={mounted}
              attachIframe={player.attachIframe}
              onIframeLoad={player.onIframeLoad}
              ready={player.ready}
              started={player.started}
              onPlay={player.playWithSound}
              showPlayIcon
            />
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setPhoneVideo(true);
            track(`${trackPrefix}_video`);
          }}
          className="flex w-full items-center gap-3 rounded-2xl border border-slate-900/8 bg-white p-2 text-left"
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-slate-950 text-white">
            <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-bold text-slate-900">
              Watch the short video
            </span>
            <span className="block text-sm text-slate-500">{phoneVideoLabel}</span>
          </span>
        </button>
      )}
    </div>
  ) : null;

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={onClose}
      onCancel={onClose}
      // A click on the backdrop lands on the <dialog> itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="welcome-modal m-auto max-h-[calc(100svh-2rem)] w-[min(100%-2rem,880px)] max-w-none overflow-visible bg-transparent p-0 text-slate-900 backdrop:bg-slate-950/55 max-md:mb-0 max-md:max-h-none max-md:w-full"
    >
      {everOpened && (
        <div className="relative grid overflow-hidden rounded-[28px] bg-[#FAF8F4] shadow-[0_40px_100px_-30px_rgba(15,23,42,0.55)] max-md:max-h-[85svh] max-md:overflow-y-auto max-md:rounded-b-none md:grid-cols-[auto_minmax(0,1fr)]">
          {/* ── Video panel (desktop / tablet) ── */}
          {video ? (
            <div className="hidden items-center bg-slate-950 p-4 md:flex">
              <div className="w-[calc(min(72svh,560px)*9/16)] overflow-hidden rounded-[20px]">
                {mounted && !isPhone && (
                  <NativeVideo video={video} active={open} autoplay={!reducedMotion} />
                )}
              </div>
            </div>
          ) : (
            <div className="hidden flex-col items-center gap-4 bg-slate-950 p-4 md:flex">
              <div className="w-[calc(min(72svh,560px)*9/16)] overflow-hidden rounded-[20px]">
                <YouTubeShortFrame
                  videoId={COFFEE_TALK_VIDEO_ID}
                  title={VIDEO_TITLE}
                  mounted={mounted && !isPhone}
                  attachIframe={player.attachIframe}
                  onIframeLoad={player.onIframeLoad}
                  ready={player.ready}
                  started={player.started}
                  onPlay={player.playWithSound}
                  showPlayIcon={reducedMotion}
                />
              </div>
              <button
                type="button"
                onClick={player.toggleSound}
                disabled={!player.ready}
                aria-pressed={!player.muted}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-bold text-white transition-colors hover:border-white/40 disabled:opacity-50"
              >
                {player.muted ? (
                  <>
                    <VolumeX className="h-4 w-4 text-[#FF8A78]" aria-hidden /> Tap for sound
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-[#FF8A78]" aria-hidden /> Sound on
                  </>
                )}
              </button>
            </div>
          )}

          {/* ── Pitch ── */}
          <div className="relative flex min-w-0 flex-col justify-center p-6 min-[576px]:p-8 md:p-10">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              ref={closeButton}
              className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            {children(phoneSlot)}
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * A self-hosted 9:16 video with native controls (so sound and scrubbing work
 * the way visitors expect). It exists only once the dialog has opened, plays
 * muted while the dialog is open (with sound when the visitor tapped to watch
 * it on a phone) and pauses when it closes.
 */
function NativeVideo({
  video,
  active,
  autoplay,
  sound = false,
}: {
  video: PitchVideo;
  active: boolean;
  autoplay: boolean;
  sound?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && autoplay) {
      el.muted = !sound;
      el.play().catch(() => {
        // Sound was refused: fall back to muted playback.
        el.muted = true;
        el.play().catch(() => {});
      });
    } else {
      el.pause();
    }
  }, [active, autoplay, sound]);
  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      aria-label={video.title}
      width={720}
      height={1280}
      muted={!sound}
      playsInline
      controls
      preload="metadata"
      className="block aspect-9/16 h-auto w-full bg-slate-950 object-cover"
    />
  );
}
