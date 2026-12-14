"use client";

import { useSyncExternalStore, type ReactNode } from "react";

import { CHRISTMAS_OFFER } from "@/content/growth-rcm";

// The offer runs to the end of its last day, US Pacific time (UTC-8 in December).
const ENDS_AT = Date.parse(`${CHRISTMAS_OFFER.endsOn}T23:59:59-08:00`);

const subscribe = () => () => {};
const isRunning = () => Date.now() <= ENDS_AT;
// Prerendered HTML can't read the clock (Cache Components), so the server
// renders the offer and the browser removes it once the deadline has passed.
const runningOnServer = () => true;

/** Renders its children only while the Christmas offer is running. */
export function OfferGate({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const running = useSyncExternalStore(subscribe, isRunning, runningOnServer);
  return running ? children : fallback;
}
