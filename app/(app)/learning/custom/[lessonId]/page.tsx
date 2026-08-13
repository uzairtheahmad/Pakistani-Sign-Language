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

export default function CustomLessonPage() {
  const router = useRouter();
  const params = useParams();
  const modal = useModal();
  const { user, authReady } = useCurrentUser();

  const lessonId = String(params.lessonId);

  const [lesson, setLesson] = useState<any>(null);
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
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [showCorrectTick, setShowCorrectTick] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const correctSoundRef = useRef<HTMLAudioElement | null>(null);

  const lessonSigns = lesson?.signs || [];
  const currentSign = lessonSigns[currentIndex];

  useEffect(() => {
    correctSoundRef.current = new Audio("/sounds/correct.mp3");
  }, []);

  useEffect(() => {
    async function loadLesson() {
      if (!user) {
        // Signed out resolves to "not found" rather than spinning forever.
        if (authReady) setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(
          doc(db, "users", user.uid, "customLessons", lessonId)
        );

        if (snap.exists()) {
          setLesson({ id: snap.id, ...snap.data() });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadLesson();
  }, [lessonId, user, authReady]);

  useEffect(() => {
    setIsAdvancing(false);
    setShowCorrectTick(false);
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

  const handleMatch = useCallback(() => {
    if (correctSoundRef.current) {
      correctSoundRef.current.currentTime = 0;
      correctSoundRef.current.play().catch(() => {});
    }

    setShowCorrectTick(true);
    setIsAdvancing(true);
  }, []);

  const matchState = useStableSignMatch({
    expectedLabel: currentSign?.modelLabel,
    predictedLabel,
    confidence: predictionConfidence,
    handDetected,
    enabled: started && !isAdvancing,
    onMatch: handleMatch,
  });

  const handleNext = useCallback(async () => {
    if (currentIndex < lessonSigns.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    try {
      if (user) {
        await setDoc(
          doc(db, "users", user.uid, "progress", "lessons"),
          { [`custom_${lessonId}`]: true },
          { merge: true }
        );
      }

      await modal.success("Lesson completed.");
      router.push("/learning");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }, [currentIndex, lessonId, lessonSigns.length, modal, router, user]);

  useEffect(() => {
    if (!isAdvancing) return;

    const timer = setTimeout(() => {
      handleNext();
    }, 800);

    return () => clearTimeout(timer);
  }, [isAdvancing, handleNext]);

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
        <PageHeader
          title="Loading lesson"
          backHref="/learning"
          backLabel="All lessons"
        />
        <p className="muted">One moment…</p>
      </>
    );
  }

  if (!lesson || lessonSigns.length === 0) {
    return (
      <PageHeader
        title="Lesson not found"
        description="This custom lesson does not exist, or it belongs to a different account."
        backHref="/learning"
        backLabel="All lessons"
      />
    );
  }

  return (
    <>
      <PageHeader
        title={lesson.title || "Custom lesson"}
        description={
          started
            ? `Sign ${currentIndex + 1} of ${lessonSigns.length}.`
            : "Have a look at the signs first, then start when you are ready."
        }
        backHref="/learning"
        backLabel="All lessons"
      />

      {!started ? (
        <PracticeIntro
          title={lesson.title || "Custom lesson"}
          signs={lessonSigns}
          kind="lesson"
          onStart={handleStart}
          starting={starting}
        />
      ) : (
        currentSign && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <SignPanel
              name={currentSign.name}
              meaning={currentSign.meaning}
              imagePath={currentSign.imagePath}
            />

            <CameraPanel
              videoRef={videoRef}
              cameraStarted={cameraStarted}
              statusText={isAdvancing ? "Correct" : matchStatusText(matchState)}
              handDetected={handDetected}
              confidence={predictionConfidence}
              prediction={predictedLabel}
              showCorrectTick={showCorrectTick}
            />
          </div>
        )
      )}
    </>
  );
}
