"use client";

import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

const WASM_PATH = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm";

const MODEL_PATH =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

/**
 * The TFLite runtime writes informational lines to console.error rather than
 * console.info. Next.js treats anything on console.error as an application
 * error, so "INFO: Created TensorFlow Lite XNNPACK delegate for CPU." surfaces
 * in the dev overlay as a Console Error even though nothing is wrong.
 *
 * Only this class of message is redirected. Anything else, including real
 * MediaPipe failures, still reaches console.error untouched.
 */
const BENIGN_LOG = /^INFO:|Created TensorFlow Lite XNNPACK delegate/;

let consolePatched = false;

function redirectBenignMediaPipeLogs() {
  if (consolePatched || typeof window === "undefined") return;
  consolePatched = true;

  const originalError = console.error.bind(console);

  console.error = (...args: unknown[]) => {
    const first = args[0];

    if (typeof first === "string" && BENIGN_LOG.test(first)) {
      console.info(...args);
      return;
    }

    originalError(...args);
  };
}

export async function createHandLandmarker() {
  redirectBenignMediaPipeLogs();

  const vision = await FilesetResolver.forVisionTasks(WASM_PATH);

  return HandLandmarker.createFromOptions(vision, {
    baseOptions: { modelAssetPath: MODEL_PATH },
    runningMode: "VIDEO",
    numHands: 1,
  });
}
