"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The exported model ends in a Softmax, so `confidence` is a real probability.
 * Requiring 0.99 on a single frame was why a sign only registered with the hand
 * very close to the camera. A lower per-frame bar plus a short hold is both
 * easier to reach and harder to trigger by accident.
 */
export const MATCH_CONFIDENCE = 0.85;
export const MATCH_HOLD_MS = 450;

export type MatchState = "idle" | "waiting" | "holding" | "wrong";

type Options = {
  expectedLabel: string | undefined;
  predictedLabel: string | undefined;
  confidence: number;
  handDetected: boolean;
  enabled: boolean;
  onMatch: () => void;
};

function normalise(value: string | undefined) {
  return String(value ?? "").trim().toLowerCase();
}

export function matchStatusText(state: MatchState) {
  switch (state) {
    case "idle":
      return "Press start when you are ready.";
    case "waiting":
      return "Show your hand to the camera.";
    case "holding":
      return "Hold it there…";
    case "wrong":
      return "Try again";
  }
}

export function useStableSignMatch({
  expectedLabel,
  predictedLabel,
  confidence,
  handDetected,
  enabled,
  onMatch,
}: Options): MatchState {
  const [state, setState] = useState<MatchState>("idle");

  // Held in a ref so a new callback identity does not restart the hold timer.
  const onMatchRef = useRef(onMatch);
  useEffect(() => {
    onMatchRef.current = onMatch;
  }, [onMatch]);

  const expected = normalise(expectedLabel);

  // Collapsed to a boolean before it reaches the effect deps: depending on the
  // raw confidence would restart the timer on every frame of jitter.
  const matches =
    expected.length > 0 &&
    normalise(predictedLabel) === expected &&
    confidence >= MATCH_CONFIDENCE;

  useEffect(() => {
    if (!enabled) {
      setState("idle");
      return;
    }

    if (!handDetected) {
      setState("waiting");
      return;
    }

    if (!matches) {
      setState("wrong");
      return;
    }

    setState("holding");

    const timer = setTimeout(() => {
      onMatchRef.current();
    }, MATCH_HOLD_MS);

    return () => clearTimeout(timer);
  }, [enabled, handDetected, matches, expected]);

  return state;
}
