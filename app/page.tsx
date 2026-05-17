import Link from "next/link";
import {
  FaBookOpen,
  FaClipboardCheck,
  FaVideo,
  FaGamepad,
  FaChartLine,
  FaBrain,
} from "react-icons/fa";

const features = [
  {
    title: "Structured Lessons",
    subtitle:
      "Step-by-step PSL lessons grouped by topic, from the alphabet to everyday phrases.",
    icon: FaBookOpen,
  },
  {
    title: "AI Evaluation",
    subtitle:
      "Practice signs in front of your camera and get instant, AI-powered feedback.",
    icon: FaClipboardCheck,
  },
  {
    title: "Video Tutorials",
    subtitle:
      "Short, focused videos covering different sign categories at your own pace.",
    icon: FaVideo,
  },
  {
    title: "Runway Game",
    subtitle:
      "An endless flash-card game that turns practice into a high-score challenge.",
    icon: FaGamepad,
  },
  {
    title: "Progress Tracking",
    subtitle:
      "See completed lessons, test scores, and where to focus next.",
    icon: FaChartLine,
  },
  {
    title: "Cognitive Analysis",
    subtitle:
      "Dashboard insights from your gameplay and learning performance.",
    icon: FaBrain,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-30 border-b border-border bg-canvas/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
          <span className="text-sm font-semibold tracking-tight text-fg">
            SignLang
          </span>
          <nav className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-[var(--radius-sm)] bg-accent px-3 py-1.5 text-xs font-medium text-fg-on-accent transition hover:opacity-90"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 pb-20">
        <section className="flex flex-col items-center pt-20 pb-12 text-center">
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-fg sm:text-5xl lg:text-6xl">
            Start signing today
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-fg-body sm:text-base">
            SignLang is an interactive web platform that pairs structured PSL
            lessons with AI-powered evaluation, video tutorials, and a flash-card
            game  so anyone can build real fluency, on any schedule.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="rounded-[var(--radius-sm)] bg-accent px-5 py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
            >
              Get started - it's free
            </Link>
          </div>
        </section>

        <section className="border-t border-border pt-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
            What's inside
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, subtitle, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent-soft text-accent">
                    <Icon className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-tight text-fg">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-body">
                      {subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
            About the project
          </h2>

          <div className="mt-6 rounded-[var(--radius-lg)] border border-border bg-surface p-6">
            <p className="text-[15px] leading-7 text-fg-body">
              SignLang was initiated in collaboration with the{" "}
              <span className="font-semibold text-fg">
                Special Education Complex Hayatabad
              </span>
              , an educational institute supporting students with speech
              impairments. The platform brings the institute's specialized
              teaching approach to a wider audience through structured lessons,
              AI-powered feedback, and real-time evaluation.
            </p>
          </div>
        </section>

        <section className="mt-14 rounded-[var(--radius-lg)] border border-accent-border bg-accent-soft p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            Ready to start signing?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-fg-body">
            Create a free account and jump into your first lesson in minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/signup"
              className="rounded-[var(--radius-sm)] bg-accent px-5 py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
            >
              Create account
            </Link>
            <Link
              href="/login"
              className="rounded-[var(--radius-sm)] border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
            >
              Log in
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-fg-muted sm:flex-row">
          <span>
            © SignLang · Build by{" "}
            <a
              href="https://www.linkedin.com/in/uzairkbrr"
              target="_blank"
              rel="noreferrer noopener"
              className="text-accent hover:underline"
            >
              Uzair Ahmad
            </a>
          </span>
          <span>Built for Pakistan Sign Language learners.</span>
        </div>
      </footer>
    </div>
  );
}
