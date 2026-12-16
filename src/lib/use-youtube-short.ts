"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The "Coffee Talk" Short, used by the home page section and the welcome modal.
 *
 * https://youtube.com/shorts/_MFxhfqUTY8 (the ID is the part after /shorts/).
 */
export const COFFEE_TALK_VIDEO_ID = "_MFxhfqUTY8";

export const YT_ORIGIN = "https://www.youtube-nocookie.com";

/** Fired on window when the welcome modal opens (detail: true) or closes. */
export const WELCOME_MODAL_EVENT = "solara:welcome-modal";

/** True while the welcome modal is open. */
export function useWelcomeModalOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onToggle = (e: Event) => setOpen(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener(WELCOME_MODAL_EVENT, onToggle);
    return () => window.removeEventListener(WELCOME_MODAL_EVENT, onToggle);
  }, []);
  return open;
}

// Self-hosted posters (a clean frame from the film). YouTube's vertical
// thumbnail (oardefault.jpg) is missing for some Shorts and comes back as a
// grey 120x90 placeholder with a 404, which never fires onError, so the
// popup showed a blurry grey box.
const POSTERS: Record<string, string> = {
  [COFFEE_TALK_VIDEO_ID]: "/images/coffee-talk-poster.webp",
};

export function youtubeShort(id: string) {
  return {
    src:
      `${YT_ORIGIN}/embed/${id}?enablejsapi=1&mute=1&playsinline=1&loop=1` +
      `&playlist=${id}&rel=0&modestbranding=1&controls=1`,
    poster: POSTERS[id] ?? `https://i.ytimg.com/vi/${id}/oar2.jpg`,
    posterFallback: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

type PlayerMessage = {
  event?: string;
  info?: { playerState?: number; muted?: boolean } | null;
};

/**
 * Drives a YouTube iframe through its postMessage API, without loading
 * YouTube's iframe_api script.
 *
 * - `active`: the player should be playing (e.g. it is in view, or the modal
 *   is open). It plays when active and the tab is visible, and pauses when
 *   inactive or the tab is hidden.
 * - `autoplay`: false keeps it from starting by itself (reduced motion); it
 *   still pauses when it becomes inactive.
 *
 * Browsers only autoplay muted, so the embed starts muted and `toggleSound` /
 * `playWithSound` turn sound on from a real click.
 */
export function useYouTubeShort({
  mounted,
  active,
  autoplay,
}: {
  mounted: boolean;
  active: boolean;
  autoplay: boolean;
}) {
  const frame = useRef<HTMLIFrameElement | null>(null);
  // A callback ref, so callers can pass it straight to the <iframe>.
  const attachIframe = useCallback((el: HTMLIFrameElement | null) => {
    frame.current = el;
  }, []);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);

  const send = useCallback((func: string, args: unknown[] = []) => {
    frame.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      YT_ORIGIN,
    );
  }, []);

  // Listen to the player: it confirms it is ready and reports state + mute.
  useEffect(() => {
    if (!mounted) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YT_ORIGIN || e.source !== frame.current?.contentWindow) return;
      let data: PlayerMessage;
      try {
        data = typeof e.data === "string" ? (JSON.parse(e.data) as PlayerMessage) : e.data;
      } catch {
        return;
      }
      setReady(true);
      const info = data.info;
      if (info?.playerState === 1) setStarted(true);
      if (typeof info?.muted === "boolean") setMuted(info.muted);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [mounted]);

  // Handshake: keep saying "listening" until the player answers.
  const readyRef = useRef(false);
  const pingTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    readyRef.current = ready;
    if (ready) window.clearInterval(pingTimer.current);
  }, [ready]);
  useEffect(() => () => window.clearInterval(pingTimer.current), []);

  const onIframeLoad = useCallback(() => {
    const ping = () =>
      frame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "listening", id: "yt-short", channel: "widget" }),
        YT_ORIGIN,
      );
    let tries = 0;
    window.clearInterval(pingTimer.current);
    ping();
    pingTimer.current = window.setInterval(() => {
      tries += 1;
      if (readyRef.current || tries > 30) window.clearInterval(pingTimer.current);
      else ping();
    }, 300);
  }, []);

  // Play when active, pause when inactive or when the tab is hidden.
  useEffect(() => {
    if (!ready) return;
    const sync = () => {
      const visible = active && document.visibilityState === "visible";
      if (visible && autoplay) send("playVideo");
      else if (!visible) send("pauseVideo");
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [ready, active, autoplay, send]);

  const playWithSound = useCallback(() => {
    send("unMute");
    send("setVolume", [100]);
    send("playVideo");
    setMuted(false);
  }, [send]);

  const toggleSound = useCallback(() => {
    if (muted) playWithSound();
    else {
      send("mute");
      setMuted(true);
    }
  }, [muted, playWithSound, send]);

  return { attachIframe, onIframeLoad, ready, started, muted, toggleSound, playWithSound };
}

/** Tracks the visitor's reduced-motion setting, following changes to it. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}
