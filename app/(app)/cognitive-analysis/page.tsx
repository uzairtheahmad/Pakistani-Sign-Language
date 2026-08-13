"use client";

import { useEffect, useRef, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
} from "firebase/firestore";
import jsPDF from "jspdf";
import { db } from "@/lib/firebase";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import PageHeader from "@/components/common/PageHeader";
import {
  calculateQuestionnaireScores,
  cognitiveQuestions,
} from "@/data/cognitiveQuestions";
import { lessonIds } from "@/data/lessons";
import { testIds } from "@/data/tests";

export default function CognitiveAnalysisPage() {
  const { user } = useCurrentUser();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [scorePreview, setScorePreview] = useState<Record<string, number> | null>(
    null
  );
  const [previewDate, setPreviewDate] = useState<string | null>(null);
  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, { score: number; total: number }>
  >({});
  const [savedReports, setSavedReports] = useState<any[]>([]);

  const previewRef = useRef<HTMLDivElement | null>(null);

  async function loadSavedReports(uid: string) {
    try {
      const snap = await getDocs(
        collection(db, "users", uid, "cognitiveReports")
      );

      const reports = snap.docs.map((reportDoc) => ({
        id: reportDoc.id,
        ...reportDoc.data(),
      }));

      setSavedReports(
        reports.sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      );
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (!user) return;
    loadSavedReports(user.uid);
  }, [user]);

  useEffect(() => {
    async function loadProgressData() {
      if (!user) return;

      try {
        const [lessonsSnap, testsSnap] = await Promise.all([
          getDoc(doc(db, "users", user.uid, "progress", "lessons")),
          getDoc(doc(db, "users", user.uid, "progress", "tests")),
        ]);

        if (lessonsSnap.exists()) {
          setLessonsCompleted(lessonsSnap.data() as Record<string, boolean>);
        }

        if (testsSnap.exists()) {
          setTestsCompleted(
            testsSnap.data() as Record<string, { score: number; total: number }>
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadProgressData();
  }, [user]);

  function generateReportText(scores: Record<string, number>) {
    const getLevel = (score: number) => {
      if (score >= 85) return "strong";
      if (score >= 70) return "good";
      if (score >= 50) return "moderate";
      return "needs improvement";
    };

    return `
Cognitive Learning Analysis Report

This report summarises the student's learning behaviour based on questionnaire responses, lesson completion data, and evaluation performance inside the Pakistan Sign Lang application.
Attention score is ${scores.attention || 0}%, which indicates ${getLevel(scores.attention || 0)} attention during learning tasks.
Memory score is ${scores.memory || 0}%, which indicates ${getLevel(scores.memory || 0)} recall of previously learned signs.
Motor coordination score is ${scores.motor || 0}%, which indicates ${getLevel(scores.motor || 0)} ability to copy and perform hand movements.
Learning speed score is ${scores.learning || 0}%, which indicates ${getLevel(scores.learning || 0)} learning progression.
Response score is ${scores.response || 0}%, which indicates ${getLevel(scores.response || 0)} response behaviour during timed activities.
Engagement score is ${scores.engagement || 0}%, which indicates ${getLevel(scores.engagement || 0)} participation and interest.
Lesson progress score is ${scores.lessonProgress || 0}%, showing how much structured learning content has been completed.
Test performance score is ${scores.testPerformance || 0}%, showing how accurately the student performed signs during evaluation.
Learning consistency score is ${scores.learningConsistency || 0}%, showing the student's overall consistency across learning and testing activities.
This report is intended for educational support and progress tracking only. It should not be treated as a medical diagnosis.
`;
  }

  function downloadPDF(scores: Record<string, number>, createdAt?: string) {
    const pdf = new jsPDF();
    const reportText = generateReportText(scores);

    pdf.setFontSize(18);
    pdf.text("Cognitive Analysis Report", 20, 20);

    pdf.setFontSize(11);
    // The report's own date, not today's: downloading an older report used to
    // stamp it with the current time.
    const stamp = createdAt ? new Date(createdAt) : new Date();
    pdf.text(`Date: ${stamp.toLocaleString()}`, 20, 30);

    const lines = pdf.splitTextToSize(reportText, 170);

    let y = 45;

    lines.forEach((line: string) => {
      if (y > 260) {
        pdf.addPage();
        y = 20;
      }

      pdf.text(line, 20, y);
      y += 8;
    });

    function drawBarChart(
      title: string,
      chartData: { label: string; value: number }[],
      startY: number
    ) {
      pdf.setFontSize(14);
      pdf.text(title, 20, startY);

      const chartX = 25;
      const chartY = startY + 12;
      const barMaxWidth = 120;
      const barHeight = 8;
      const gap = 12;

      chartData.forEach((item, index) => {
        const yPos = chartY + index * gap;
        const barWidth = (item.value / 100) * barMaxWidth;

        pdf.setFontSize(9);
        pdf.text(item.label, chartX, yPos);

        pdf.setFillColor(42, 79, 117);
        pdf.rect(chartX + 45, yPos - 5, barWidth, barHeight, "F");

        pdf.setTextColor(0, 0, 0);
        pdf.text(`${item.value}%`, chartX + 170, yPos);
      });

      return chartY + chartData.length * gap + 10;
    }

    if (y > 180) {
      pdf.addPage();
      y = 20;
    }

    y += 10;

    y = drawBarChart(
      "Chart 1: Cognitive Behaviour Scores",
      [
        { label: "Attention", value: scores.attention || 0 },
        { label: "Memory", value: scores.memory || 0 },
        { label: "Motor", value: scores.motor || 0 },
        { label: "Learning", value: scores.learning || 0 },
        { label: "Response", value: scores.response || 0 },
        { label: "Engagement", value: scores.engagement || 0 },
      ],
      y
    );

    if (y > 220) {
      pdf.addPage();
      y = 20;
    }

    drawBarChart(
      "Chart 2: App Performance Scores",
      [
        { label: "Lessons", value: scores.lessonProgress || 0 },
        { label: "Tests", value: scores.testPerformance || 0 },
        { label: "Consistency", value: scores.learningConsistency || 0 },
      ],
      y + 10
    );

    pdf.save("cognitive-analysis-report.pdf");
  }

  async function saveAnalysis(scores: Record<string, number>) {
    if (!user) return;

    try {
      await addDoc(collection(db, "users", user.uid, "cognitiveReports"), {
        scores,
        answers,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.log(error);
    }
  }

  function calculateAppPerformanceScores() {
    const completedLessonCount = lessonIds.filter(
      (id) => lessonsCompleted[`lesson${id}`]
    ).length;

    const testResults = Object.values(testsCompleted);
    const totalTestScore = testResults.reduce((sum, test) => sum + test.score, 0);
    const totalTestMarks = testResults.reduce((sum, test) => sum + test.total, 0);

    const lessonTotal = lessonIds.length;
    const combinedTotal = lessonTotal + testIds.length;

    const lessonProgress = lessonTotal
      ? Math.round((completedLessonCount / lessonTotal) * 100)
      : 0;

    const testPerformance =
      totalTestMarks > 0
        ? Math.round((totalTestScore / totalTestMarks) * 100)
        : 0;

    const rawConsistency =
      testResults.length > 0
        ? combinedTotal
          ? ((completedLessonCount + testResults.length) / combinedTotal) * 100
          : 0
        : lessonProgress;

    return {
      lessonProgress,
      testPerformance,
      // Custom tests can push the numerator past the built-in total.
      learningConsistency: Math.min(Math.round(rawConsistency), 100),
    };
  }

  function showPreview(
    scores: Record<string, number>,
    createdAt?: string
  ) {
    setScorePreview(scores);
    setPreviewDate(createdAt ?? new Date().toISOString());

    requestAnimationFrame(() => {
      previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const allAnswered = Object.keys(answers).length === cognitiveQuestions.length;

  return (
    <>
      <PageHeader
        title="Cognitive analysis"
        description="Answer each question about the student. The answers combine with lesson and test progress to produce a learning report."
      />

      <div className="space-y-3">
        {cognitiveQuestions.map((q) => (
          <div key={q.id} className="card">
            <h3 className="section-title text-base">{q.question}</h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.score;

                return (
                  <button
                    key={opt.label}
                    type="button"
                    suppressHydrationWarning
                    aria-pressed={selected}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                    }
                    className="btn btn-sm"
                    style={
                      selected
                        ? {
                            borderColor: "var(--accent)",
                            color: "var(--accent)",
                          }
                        : undefined
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <button
          type="button"
          suppressHydrationWarning
          disabled={!allAnswered}
          onClick={async () => {
            const finalScores = {
              ...calculateQuestionnaireScores(answers),
              ...calculateAppPerformanceScores(),
            };

            showPreview(finalScores);
            await saveAnalysis(finalScores);
            if (user) loadSavedReports(user.uid);
          }}
          className="btn btn-primary"
        >
          Generate report
        </button>

        {!allAnswered && (
          <p className="faint mt-2 text-sm">
            Answer all {cognitiveQuestions.length} questions to generate a report.
          </p>
        )}
      </div>

      {scorePreview && (
        <div ref={previewRef} className="card mt-8 scroll-mt-8">
          <h2 className="section-title">Report</h2>

          {previewDate && (
            <p className="faint mt-1 text-sm">
              {new Date(previewDate).toLocaleString()}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Object.entries(scorePreview).map(([category, score]) => (
              <div key={category} className="stat">
                <div className="faint text-xs capitalize">{category}</div>
                <div className="mt-1 text-lg font-semibold">{score}%</div>
              </div>
            ))}
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => downloadPDF(scorePreview, previewDate ?? undefined)}
            className="btn btn-sm mt-6"
          >
            Download PDF
          </button>
        </div>
      )}

      {savedReports.length > 0 && (
        <section className="mt-12">
          <h2 className="section-title">Previous reports</h2>

          <div className="mt-4 space-y-2">
            {savedReports.map((saved) => (
              <div
                key={saved.id}
                className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border)] px-5 py-4"
              >
                <div>
                  <div className="faint text-xs">Report date</div>
                  <div className="mt-0.5 text-sm font-semibold">
                    {new Date(saved.createdAt).toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => showPreview(saved.scores, saved.createdAt)}
                  className="btn btn-sm"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
