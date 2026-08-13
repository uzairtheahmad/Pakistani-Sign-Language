import Link from "next/link";
import {
  FaBookOpen,
  FaBrain,
  FaChartLine,
  FaClipboardCheck,
  FaGamepad,
  FaVideo,
} from "react-icons/fa";

const features = [
  {
    title: "Structured lessons",
    subtitle:
      "PSL signs introduced a few at a time, in a fixed order, with the next set unlocking as you go.",
    icon: FaBookOpen,
  },
  {
    title: "Evaluation",
    subtitle:
      "Perform each sign in front of the camera and get an immediate result.",
    icon: FaClipboardCheck,
  },
  {
    title: "Video tutorials",
    subtitle:
      "Short clips covering the alphabet, fruits, birds, colours and more.",
    icon: FaVideo,
  },
  {
    title: "Games",
    subtitle:
      "An endless runner that turns sign practice into a high-score challenge.",
    icon: FaGamepad,
  },
  {
    title: "Progress",
    subtitle: "Completed lessons, test scores, and what to try next.",
    icon: FaChartLine,
  },
  {
    title: "Cognitive analysis",
    subtitle:
      "A teaching aid that combines a teacher's observations with recorded progress.",
    icon: FaBrain,
  },
];

export default function LandingPage() {
  // Not .page: its 3rem top padding would push the header down and stop the
  // bottom border short of the viewport edges. Sections pad themselves.
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-[var(--border)]">
        <div className="shell flex items-center justify-between px-6 py-4">
          <div>
            <span className="block font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight">
              PSL
            </span>
            <span className="faint block text-[10px] font-medium uppercase tracking-[0.16em]">
              Pakistan Sign Language
            </span>
          </div>

          <nav className="flex items-center gap-2">
            <Link href="/login" className="btn btn-sm">
              Log in
            </Link>
            <Link href="/signup" className="btn btn-sm btn-primary">
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <main className="shell px-6 pb-20">
        <section className="py-16 text-center">
          <h1 className="page-title text-4xl sm:text-5xl">
            Learn Pakistan Sign Language
          </h1>

          <p className="lede mx-auto mt-5 max-w-3xl">
            Pakistan Sign Lang pairs structured lessons with camera-based practice,
            video tutorials and progress tracking. It was built for the students
            of the{" "}
            <a
              href="https://www.facebook.com/p/Special-Education-Complex-Peshawar-100089578459921/"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap underline"
              style={{ color: "var(--accent)" }}
            >
              Special Education Complex Hayatabad
            </a>
            .
          </p>

          <div className="mt-8">
            <Link href="/signup" className="btn btn-primary">
              Create a free account
            </Link>
          </div>
        </section>

        <section className="border-t border-[var(--border)] pt-10">
          <h2 className="section-title">What is inside</h2>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, subtitle, icon: Icon }) => (
              <div key={title} className="card">
                <Icon aria-hidden="true" style={{ color: "var(--accent)" }} />
                <h3 className="section-title mt-3 text-base">{title}</h3>
                <p className="muted mt-1 text-sm">{subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-[var(--border)] pt-10">
          <h2 className="section-title">Your camera stays on your device</h2>

          <p className="lede mt-3 max-w-2xl">
            Sign recognition runs entirely in the browser. Video is never
            uploaded. Only your scores are saved.{" "}
            <Link
              href="/privacy-notice"
              className="underline"
              style={{ color: "var(--accent)" }}
            >
              Read the privacy notice
            </Link>
            .
          </p>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="shell flex flex-col items-center justify-between gap-2 px-6 py-6 text-sm sm:flex-row">
          <span className="faint">
            Built and donated as a volunteer project for the Special Education
            Complex Hayatabad.
          </span>
          <Link href="/privacy-notice" className="faint hover:underline">
            Privacy notice
          </Link>
        </div>
      </footer>
    </div>
  );
}
