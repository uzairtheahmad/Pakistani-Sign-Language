"use client";

import { useRouter, useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import type { HandLandmarker } from "@mediapipe/tasks-vision";
import { createHandLandmarker } from "@/app/lib/handLandmarker";
import { db } from "@/lib/firebase";
import { loadOnnxModel, predictFromLandmarks } from "@/app/lib/onnxModel";
import {
  matchStatusText,
  useStableSignMatch,
} from "@/app/lib/useStableSignMatch";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import { useModal } from "@/components/common/ModalProvider";
import PageHeader from "@/components/common/PageHeader";
import PracticeIntro from "@/components/practice/PracticeIntro";
import SignPanel from "@/components/practice/SignPanel";
import CameraPanel from "@/components/practice/CameraPanel";

const SECONDS_PER_SIGN = 10;

export default function CustomEvaluationPage() {
  const router = useRouter();
  const params = useParams();
  const modal = useModal();
  const { user, authReady } = useCurrentUser();

  const testId = String(params.testId);

  const [test, setTest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [started, setStarted] = useState(false);
  const [starting, setStarting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cameraStarted, setCameraStarted] = useState(false);
  const [handDetected, setHandDetected] = useState(false);
  const [predictedLabel, setPredictedLabel] = useState("None");
  const [predictionConfidence, setPredictionConfidence] = useState(0);
  const [handLandmarker, setHandLandmarker] = useState<HandLandmarker | null>(
    null
  );
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_SIGN);
  const [score, setScore] = useState(0);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [pendingResult, setPendingResult] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const wrongSoundRef = useRef<HTMLAudioElement | null>(null);

  const testSigns = test?.signs || [];
  const currentSign = testSigns[currentIndex];

  useEffect(() => {
    wrongSoundRef.current = new Audio("/sounds/wrong.mp3");
  }, []);

  useEffect(() => {
    async function loadCustomTest() {
      if (!user) {
        if (authReady) setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(
          doc(db, "users", user.uid, "customTests", testId)
        );

        if (snap.exists()) {
          setTest({ id: snap.id, ...snap.data() });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadCustomTest();
  }, [testId, user, authReady]);

  useEffect(() => {
    setIsAdvancing(false);
    setPendingResult(null);
    setTimeLeft(SECONDS_PER_SIGN);
    setPredictedLabel("None");
    setPredictionConfidence(0);
    setHandDetected(false);
  }, [currentIndex]);

  useEffect(() => {
    if (!started) return;

    let cancelled = false;

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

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
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let cancelled = false;

    async function setupHandLandmarker() {
      try {
        const landmarker = await createHandLandmarker();

        if (cancelled) return;
        setHandLandmarker(landmarker);
      } catch (error) {
        console.log(error);
      }
    }

    setupHandLandmarker();

    return () => {
      cancelled = true;
    };
  }, [started]);

  useEffect(() => {
    if (!handLandmarker || !videoRef.current) return;

    let cancelled = false;
    let animationFrameId = 0;
    let lastVideoTime = -1;
    let lastTimestamp = 0;

    const detect = async () => {
      if (cancelled) return;
      const video = videoRef.current;

      if (video && video.readyState >= 2 && !video.paused) {
        if (video.currentTime !== lastVideoTime) {
          lastVideoTime = video.currentTime;

          const timestamp = Math.max(performance.now(), lastTimestamp + 1);
          lastTimestamp = timestamp;

          const result = handLandmarker.detectForVideo(video, timestamp);
          if (cancelled) return;

          if (result.landmarks && result.landmarks.length > 0) {
            setHandDetected(true);

            const landmarks: number[] = [];
            for (const lm of result.landmarks[0]) {
              landmarks.push(lm.x, lm.y, lm.z);
            }

            const prediction = await predictFromLandmarks(landmarks);
            if (cancelled) return;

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

      if (cancelled) return;
      animationFrameId = requestAnimationFrame(detect);
    };

    detect();

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrameId);
    };
  }, [handLandmarker]);

  useEffect(() => {
    if (!started || isAdvancing) return;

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
  }, [currentIndex, isAdvancing, started]);

  const handleMatch = useCallback(() => {
    setIsAdvancing(true);
    setPendingResult(true);
  }, []);

  const matchState = useStableSignMatch({
    expectedLabel: currentSign?.modelLabel,
    predictedLabel,
    confidence: predictionConfidence,
    handDetected,
    enabled: started && !isAdvancing,
    onMatch: handleMatch,
  });

  const handleNext = useCallback(
    async (correct: boolean) => {
      const finalScore = correct ? score + 1 : score;

      if (correct) setScore(finalScore);

      if (currentIndex < testSigns.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        return;
      }

      try {
        if (user) {
          await setDoc(
            doc(db, "users", user.uid, "progress", "tests"),
            {
              [`custom_${testId}`]: {
                score: finalScore,
                total: testSigns.length,
              },
            },
            { merge: true }
          );
        }

        await modal.success(
          `Test completed. You scored ${finalScore} out of ${testSigns.length}.`
        );
        router.push("/evaluation");
      } catch (error: any) {
        await modal.error(error.message);
      }
    },
    [currentIndex, modal, router, score, testId, testSigns.length, user]
  );

  useEffect(() => {
    if (pendingResult === null) return;

    const timer = setTimeout(() => {
      handleNext(pendingResult);
    }, 800);

    return () => clearTimeout(timer);
  }, [pendingResult, handleNext]);

  async function handleStart() {
    setStarting(true);

    try {
      await loadOnnxModel();
      setStarted(true);
    } catch (error) {
      console.log(error);
      await modal.error("The sign recognition model could not be loaded.");
    } finally {
      setStarting(false);
    }
  }

  if (loading) {
    return (
      <>
        <PageHeader title="Loading test" backHref="/evaluation" backLabel="All tests" />
        <p className="muted">One moment…</p>
      </>
    );
  }

  if (!test || testSigns.length === 0) {
    return (
      <PageHeader
        title="Test not found"
        description="This custom test does not exist, or it belongs to a different account."
        backHref="/evaluation"
        backLabel="All tests"
      />
    );
  }

  return (
    <>
      <PageHeader
        title={test.title || "Custom test"}
        description={
          started
            ? `Sign ${currentIndex + 1} of ${testSigns.length}. Score so far: ${score}.`
            : "Have a look at the signs first, then start when you are ready."
        }
        backHref="/evaluation"
        backLabel="All tests"
      />

      {!started ? (
        <PracticeIntro
          title={test.title || "Custom test"}
          signs={testSigns}
          kind="test"
          onStart={handleStart}
          starting={starting}
        />
      ) : (
        currentSign && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SignPanel
              name={currentSign.name}
              meaning={currentSign.meaning}
              footer={
                <div className="text-center">
                  <div
                    className="page-title tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {timeLeft}s
                  </div>
                  <div className="faint mt-1 text-xs">Time left</div>
                </div>
              }
            />

            <CameraPanel
              videoRef={videoRef}
              cameraStarted={cameraStarted}
              statusText={
                isAdvancing
                  ? pendingResult
                    ? "Correct"
                    : "Out of time"
                  : matchStatusText(matchState)
              }
              handDetected={handDetected}
              confidence={predictionConfidence}
              prediction={predictedLabel}
            />
          </div>
        )
      )}
    </>
  );
}
