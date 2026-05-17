"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import AuthGuard from "@/components/common/AuthGuard";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { loadOnnxModel, predictFromLandmarks } from "@/app/lib/onnxModel";
import {
  HandLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export default function CustomEvaluationPage() {
  const router = useRouter();
  const params = useParams();

  const testId = String(params.testId);

  const [test, setTest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState("Performing...");
  const [cameraStarted, setCameraStarted] = useState(false);
  const [mediapipeReady, setMediapipeReady] = useState(false);
  const [handDetected, setHandDetected] = useState(false);
  const [modelStatus, setModelStatus] = useState("Not Loaded");
  const [predictedLabel, setPredictedLabel] = useState("None");
  const [predictionConfidence, setPredictionConfidence] = useState(0);
  const [handLandmarker, setHandLandmarker] =
    useState<HandLandmarker | null>(null);

  const [timeLeft, setTimeLeft] = useState(10);
  const [score, setScore] = useState(0);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [pendingResult, setPendingResult] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const wrongSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    wrongSoundRef.current = new Audio("/sounds/wrong.mp3");
  }, []);

  useEffect(() => {
    async function loadCustomTest() {
      if (!auth.currentUser) return;

      try {
        const testRef = doc(
          db,
          "users",
          auth.currentUser.uid,
          "customTests",
          testId
        );

        const snap = await getDoc(testRef);

        if (snap.exists()) {
          setTest({
            id: snap.id,
            ...snap.data(),
          });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadCustomTest();
  }, [testId]);

  const testSigns = test?.signs || [];
  const currentSign = testSigns[currentIndex];

  useEffect(() => {
    setStatus("Performing...");
    setIsAdvancing(false);
    setPendingResult(null);
    setTimeLeft(10);
    setPredictedLabel("None");
    setPredictionConfidence(0);
    setHandDetected(false);
  }, [currentIndex]);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraStarted(true);
        }
      } catch (error) {
        console.log(error);
        setCameraStarted(false);
      }
    }

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    async function setupHandLandmarker() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          },
          runningMode: "VIDEO",
          numHands: 1,
        });

        setHandLandmarker(landmarker);
        setMediapipeReady(true);
      } catch (error) {
        console.log(error);
        setMediapipeReady(false);
      }
    }

    setupHandLandmarker();
  }, []);

  useEffect(() => {
    if (
      !handLandmarker ||
      !videoRef.current ||
      !cameraStarted ||
      modelStatus !== "Loaded"
    ) {
      return;
    }

    let animationFrameId = 0;
    let lastVideoTime = -1;

    const detect = async () => {
      const video = videoRef.current;

      if (video && video.readyState >= 2 && !video.paused) {
        if (video.currentTime !== lastVideoTime) {
          lastVideoTime = video.currentTime;

          const result = handLandmarker.detectForVideo(video, performance.now());

          if (result.landmarks && result.landmarks.length > 0) {
            setHandDetected(true);

            const hand = result.landmarks[0];
            const landmarks: number[] = [];

            for (const lm of hand) {
              landmarks.push(lm.x, lm.y, lm.z);
            }

            const prediction = await predictFromLandmarks(landmarks);

            if (prediction) {
              setPredictedLabel(prediction.label);
              setPredictionConfidence(prediction.confidence);
            } else {
              setPredictedLabel("No Prediction");
              setPredictionConfidence(0);
            }
          } else {
            setHandDetected(false);
            setPredictedLabel("None");
            setPredictionConfidence(0);
          }
        }
      }

      animationFrameId = requestAnimationFrame(detect);
    };

    detect();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [handLandmarker, cameraStarted, modelStatus]);

  useEffect(() => {
    if (modelStatus !== "Loaded") return;
    if (isAdvancing) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          if (wrongSoundRef.current) {
            wrongSoundRef.current.currentTime = 0;
            wrongSoundRef.current.play().catch(() => {});
          }

          setIsAdvancing(true);
          setPendingResult(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isAdvancing, modelStatus]);

  useEffect(() => {
    if (modelStatus !== "Loaded") return;
    if (!handDetected) {
      setStatus("Performing...");
      return;
    }
    if (isAdvancing) return;
    if (!currentSign || !currentSign.modelLabel || !predictedLabel) return;

    const expectedLabel = String(currentSign.modelLabel).trim().toLowerCase();
    const actualLabel = String(predictedLabel).trim().toLowerCase();

    const isCorrectCurrentSign =
      actualLabel === expectedLabel && predictionConfidence >= 0.99;

    if (isCorrectCurrentSign) {
      setStatus("Correct!");
      setIsAdvancing(true);
      setPendingResult(true);
    } else {
      setStatus("Try Again");
    }
  }, [
    predictedLabel,
    predictionConfidence,
    handDetected,
    modelStatus,
    isAdvancing,
    currentSign,
  ]);

  useEffect(() => {
    if (pendingResult === null) return;

    const timer = setTimeout(() => {
      handleNext(pendingResult);
    }, 800);

    return () => clearTimeout(timer);
  }, [pendingResult]);

  async function handleNext(correct: boolean) {
    const newScore = correct ? score + 1 : score;

    if (correct) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < testSigns.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      try {
        if (auth.currentUser) {
          await setDoc(
            doc(db, "users", auth.currentUser.uid, "progress", "tests"),
            {
              [`custom_${testId}`]: {
                score: newScore,
                total: testSigns.length,
              },
            },
            { merge: true }
          );
        }

        alert(`Test Completed! Score: ${newScore}/${testSigns.length}`);
        router.push("/evaluation");
      } catch (error: any) {
        alert(error.message);
      }
    }
  }

  if (loading) {
    return (
      <AuthGuard>
        <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-fg-muted">
          Loading custom test…
        </div>
      </AuthGuard>
    );
  }

  if (!test || !currentSign) {
    return (
      <AuthGuard>
        <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-fg-muted">
          Custom test not found.
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-canvas">
        <header className="sticky top-0 z-30 border-b border-border bg-canvas/85 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <button
              onClick={() => router.push("/evaluation")}
              className="text-xs font-medium text-fg-body hover:text-accent"
            >
              ← Back
            </button>
            <span className="text-sm font-semibold tracking-tight text-fg">
              {test.title}{" "}
              <span className="font-mono text-xs text-fg-muted">
                ({currentIndex + 1}/{testSigns.length})
              </span>
            </span>
            <span className="font-mono text-xs text-fg-muted">
              Score: {score}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-6 py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <h3 className="text-3xl font-bold tracking-tight text-fg">
                {currentSign.name}
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-fg-body">
                {currentSign.meaning}
              </p>

              <div className="mt-10 text-center">
                <div className="font-mono text-5xl font-bold tracking-tight text-accent">
                  {timeLeft}s
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-fg-muted">
                  Time left
                </div>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <div className="relative h-80 w-full overflow-hidden rounded-[var(--radius)] border border-border bg-[#0b0b0f]">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />

                {!cameraStarted && (
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-white/90">
                    Allow camera access…
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-[var(--radius)] border border-border bg-surface-muted px-5 py-4 text-center">
                <div className="text-sm font-semibold text-fg">{status}</div>

                <div className="mt-2 text-xs text-fg-muted">
                  Hand: {handDetected ? "Detected" : "Not detected"}
                </div>

                <div className="mt-1 text-xs text-fg-muted">
                  Confidence: {(predictionConfidence * 100).toFixed(1)}%
                </div>
              </div>

              <button
                onClick={async () => {
                  try {
                    setPredictedLabel("None");
                    setPredictionConfidence(0);
                    setHandDetected(false);

                    await loadOnnxModel();

                    setModelStatus("Loaded");
                  } catch (error) {
                    console.log(error);
                    setModelStatus("Failed");
                  }
                }}
                className="mt-4 w-full rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
              >
                Start
              </button>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}