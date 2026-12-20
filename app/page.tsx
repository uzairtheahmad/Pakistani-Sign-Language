import type { Metadata } from "next";
import Link from "next/link";
import {
  FaBookOpen,
  FaBrain,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaGamepad,
  FaLock,
  FaPlay,
  FaStar,
  FaVideo,
} from "react-icons/fa";
import {
  PublicFooter,
  PublicHeader,
  SCHOOL_URL,
} from "@/components/home/PublicChrome";
import { games } from "@/data/games";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Answers to the questions people search for most (Ahrefs, Pakistan and
 * worldwide). Shown on the page and mirrored in FAQPage structured data.
 */
const faqs = [
  {
    q: "What is Pakistan Sign Language (PSL)?",
    a: "Pakistan Sign Language is the sign language used by the Deaf community across Pakistan. Like every sign language it has its own signs and grammar, so it is not a word-for-word copy of Urdu or English.",
  },
  {
    q: "Is sign language universal?",
    a: "No. Each country has its own sign language. Pakistan Sign Language is different from American Sign Language (ASL) and British Sign Language (BSL), which is why learners in Pakistan need PSL lessons.",
  },
  {
    q: "How do I learn the sign language alphabet?",
    a: "Start with a few letters at a time. Each PSL lesson teaches five Urdu alphabet signs with a photo of each one, then you practise in front of your webcam and the camera checks your sign straight away.",
  },
  {
    q: "Can I learn sign language online for free?",
    a: "Yes. PSL is free for every student and teacher. It runs in the browser on a computer with a webcam, with no app to install.",
  },
  {
    q: "Who is this sign language app for?",
    a: "It was built for deaf and hard-of-hearing students at the Special Education Complex Hayatabad in Peshawar, and it works for their teachers, families and anyone who wants to learn basic sign language.",
  },
  {
    q: "Does the camera upload my video?",
    a: "No. Sign language recognition runs entirely on your device. No video, no images and no hand positions are uploaded; only your lesson and test scores are saved to your account.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-PK",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

// Real numbers only. 37 = the classes the camera model recognises
// (public/model-data/classes.json); 6 = the video categories on /tutorials.
const stats = [
  { value: "37", label: "Urdu letters the camera checks" },
  { value: "6", label: "video collections" },
  { value: String(games.length), label: "sign games" },
];

const features = [
  {
    title: "Structured lessons",
    text: "Signs unlock in order, a few at a time, so nobody feels lost.",
    icon: FaBookOpen,
    tint: "#3D6FE0",
    soft: "var(--surface)",
  },
  {
    title: "Camera evaluation",
    text: "Perform each sign in front of the camera and get an answer straight away.",
    icon: FaCamera,
    tint: "#187A39",
    soft: "var(--success-soft)",
  },
  {
    title: "Video tutorials",
    text: "Short sign language videos for the Urdu and English alphabets, fruits, birds, colours and geography.",
    icon: FaVideo,
    tint: "#C65A00",
    soft: "color-mix(in srgb, #FF8A1F 14%, var(--background))",
  },
  {
    title: "Games",
    text: "Runway, an endless runner, and Sign Match, a memory game, both built on real signs.",
    icon: FaGamepad,
    tint: "#C0306A",
    soft: "color-mix(in srgb, #E0457B 12%, var(--background))",
  },
  {
    title: "Progress",
    text: "Completed lessons, test scores, and what to try next.",
    icon: FaChartLine,
    tint: "#6A4BD8",
    soft: "color-mix(in srgb, #7B5CE6 12%, var(--background))",
  },
  {
    title: "Cognitive analysis",
    text: "A teaching aid that combines a teacher's observations with recorded progress.",
    icon: FaBrain,
    tint: "#0E7F8C",
    soft: "color-mix(in srgb, #14A3B8 12%, var(--background))",
  },
];

/** A photo card from the hero's fan of sign cards. */
function SignCard({
  src,
  letter,
  name,
  className,
  tilt,
  delay,
}: {
  src: string;
  letter: string;
  name: string;
  className: string;
  tilt: string;
  delay: string;
}) {
  return (
    <div
      className={`sky-bob absolute w-[150px] rounded-[24px] bg-white p-2.5 shadow-[0_20px_40px_rgba(20,40,110,0.35)] sm:w-[180px] ${className}`}
      style={
        {
          "--tilt": tilt,
          transform: `rotate(${tilt})`,
          animationDelay: delay,
        } as React.CSSProperties
      }
    >
      <img
        src={src}
        alt={`Hand sign for ${name}`}
        className="block h-[190px] w-full rounded-[18px] object-cover sm:h-[220px]"
      />
      <p className="px-1 pt-2 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--ink)]">
        {letter} · {name}
      </p>
    </div>
  );
}

function HeroArt() {
  return (
    <div className="relative mx-auto h-[540px] w-full max-w-[520px]" aria-hidden="true">
      <SignCard
        src="/images/signs/lesson1/sign2.jpg"
        letter="ب"
        name="Bay"
        className="left-0 top-[90px]"
        tilt="-12deg"
        delay="0s"
      />
      <SignCard
        src="/images/signs/lesson1/sign3.jpg"
        letter="چ"
        name="Chay"
        className="right-0 top-[60px]"
        tilt="10deg"
        delay="0.8s"
      />

      <div
        className="sky-bob absolute left-1/2 top-5 -ml-[145px] w-[290px] rounded-[30px] bg-white p-3.5 shadow-[0_30px_60px_rgba(20,40,110,0.45)]"
        style={{ animationDelay: "0.3s" }}
      >
        <div className="relative">
          <img
            src="/images/signs/lesson1/sign1.jpg"
            alt=""
            className="block h-[280px] w-full rounded-[22px] object-cover"
          />
          <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--ink)]">
              <FaPlay size={12} />
            </span>
            <span className="h-1.5 flex-1 rounded-full bg-white/55">
              <span className="block h-full w-[62%] rounded-full bg-white" />
            </span>
          </div>
        </div>
        <p className="mb-3 mt-4 text-center font-[family-name:var(--font-heading)] text-xl font-semibold text-[var(--ink)]">
          What does this sign mean?
        </p>
        <div className="grid grid-cols-3 gap-2 text-center font-[family-name:var(--font-heading)] font-semibold">
          <span className="rounded-[14px] bg-[#187A39] py-2.5 text-white shadow-[0_4px_0_#0F5A28]">
            ا Alif
          </span>
          <span className="rounded-[14px] bg-[#EEF3FF] py-2.5 text-[var(--ink)] shadow-[0_4px_0_#C9D6F5]">
            ب Bay
          </span>
          <span className="rounded-[14px] bg-[#EEF3FF] py-2.5 text-[var(--ink)] shadow-[0_4px_0_#C9D6F5]">
            د Daal
          </span>
        </div>
      </div>

      <div className="sky-wiggle absolute bottom-6 right-4 hidden sm:block rounded-[18px] bg-[var(--sun)] px-4 py-3 font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--ink)] shadow-[0_6px_0_var(--sun-deep)]">
        Nice one!
      </div>
      <div
        className="sky-bob absolute bottom-4 left-2 flex items-center gap-2.5 rounded-[18px] bg-white px-4 py-3 font-extrabold text-[var(--ink)] shadow-[0_12px_30px_rgba(20,40,110,0.3)]"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#187A39] text-white">
          <FaCheck size={13} />
        </span>
        Camera says: correct
      </div>
    </div>
  );
}

/** The three coloured "Learn / Practice / Play" panels. */
function StepPanels() {
  return (
    <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
      <div style={{ ["--i" as string]: 0 }}
        className="reveal lift rounded-[40px] bg-[var(--sky)] p-7 pt-9 text-white shadow-[0_8px_0_var(--sky-deep)]">
        <h3 className="text-[2.6rem] font-bold">Learn</h3>
        <p className="mb-6 mt-2 text-[1.05rem]">
          Five signs per lesson, each with a photo and its meaning.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { src: "/images/signs/lesson1/sign4.jpg", label: "د Daal" },
            { src: "/images/signs/lesson2/sign1.jpg", label: "پ Pay" },
          ].map((sign) => (
            <div key={sign.label} className="rounded-[20px] bg-white p-2 text-[var(--ink)]">
              <img
                src={sign.src}
                alt={`Hand sign for ${sign.label}`}
                className="block h-[120px] w-full rounded-[14px] object-cover"
              />
              <p className="pt-1.5 text-center font-[family-name:var(--font-heading)] font-semibold">
                {sign.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ["--i" as string]: 1 }}
        className="reveal lift rounded-[40px] bg-[#187A39] p-7 pt-9 text-white shadow-[0_8px_0_#0F5A28]">
        <h3 className="text-[2.6rem] font-bold">Practice</h3>
        <p className="mb-6 mt-2 text-[1.05rem]">
          Sign in front of your camera and find out right away.
        </p>
        <div className="relative h-[268px] overflow-hidden rounded-[26px] bg-[var(--ink)]">
          <img
            src="/images/signs/extra/meem.jpg"
            alt="Hand sign for Meem in front of the camera"
            className="h-full w-full object-cover"
          />
          <span className="absolute left-4 top-4 h-8 w-8 rounded-tl-[10px] border-l-4 border-t-4 border-white" />
          <span className="absolute right-4 top-4 h-8 w-8 rounded-tr-[10px] border-r-4 border-t-4 border-white" />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-[18px] bg-white px-3.5 py-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--ink)]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#187A39] text-white">
              <FaCheck size={14} />
            </span>
            Correct! م Meem
          </div>
        </div>
      </div>

      <div style={{ ["--i" as string]: 2 }}
        className="reveal lift rounded-[40px] bg-[#FF9F43] p-7 pt-9 text-[var(--ink)] shadow-[0_8px_0_#D97A1E]">
        <h3 className="text-[2.6rem] font-bold">Play</h3>
        <p className="mb-6 mt-2 text-[1.05rem]">
          Runway and Sign Match turn practice into a high score.
        </p>
        <div className="relative h-[268px] overflow-hidden rounded-[26px] bg-[#DDF5D3]">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 300 268"
            preserveAspectRatio="none"
          >
            <path
              d="M70 230 C 220 210, 230 160, 150 135 S 70 60, 200 40"
              fill="none"
              stroke="#9BD48A"
              strokeWidth="16"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute left-[12%] top-[196px] flex h-[50px] w-[60px] items-center justify-center rounded-full bg-[#2FB35A] text-white shadow-[0_6px_0_#1E8A41]">
            <FaCheck size={20} />
          </span>
          <span className="sky-ping absolute left-[38%] top-[106px] h-[60px] w-[72px] rounded-full bg-[var(--sky)] opacity-30" />
          <span className="absolute left-[38%] top-[106px] flex h-[60px] w-[72px] items-center justify-center rounded-full bg-[var(--sky)] text-white shadow-[0_6px_0_var(--sky-deep)]">
            <FaStar size={26} />
          </span>
          <span className="absolute left-[50%] top-[62px] rounded-[12px] bg-[#FF8A1F] px-3 py-1.5 font-[family-name:var(--font-heading)] text-[15px] font-semibold text-[var(--ink)]">
            You&apos;re here!
          </span>
          <span className="absolute left-[60%] top-4 flex h-[46px] w-[56px] items-center justify-center rounded-full bg-[#E2E6DC] text-[#5E6653] shadow-[0_6px_0_#C2C9B8]">
            <FaLock size={16} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[var(--sky)] text-white">
      <div className="relative">
        <span aria-hidden="true" className="sky-drift absolute bottom-7 left-[8%] hidden h-[46px] w-[190px] rounded-full bg-white/15 md:block" />
        <span aria-hidden="true" className="sky-drift absolute bottom-14 right-[10%] hidden h-[60px] w-[260px] rounded-full bg-white/10 [animation-direction:alternate-reverse] md:block" />

        <PublicHeader />

        <section className="shell relative flex flex-wrap items-center gap-14 px-6 pb-32 pt-10 sm:px-8">
          <div className="sky-rise min-w-0 flex-[1_1_460px]">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[15px] font-bold">
              <FaStar aria-hidden="true" className="shrink-0 text-[var(--sun)]" />
              <span>
                Built for the{" "}
                <a
                  href={SCHOOL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Special Education Complex Hayatabad
                </a>
              </span>
            </p>

            <h1 className="text-5xl font-bold leading-[1.04] sm:text-[4.4rem]">
              Learn Pakistan Sign Language the{" "}
              <span className="inline-block -rotate-3 rounded-full bg-white px-5 pb-1.5 text-[var(--sky-deep)] shadow-[0_6px_0_#1E3F99]">
                easy
              </span>{" "}
              way
            </h1>

            <p className="mt-7 max-w-[520px] text-xl leading-relaxed">
              Free, bite-sized lessons on the sign language alphabet in Urdu and
              English, a camera that checks your signs, and games that make
              practice feel like play.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/signup" className="btn btn-sun btn-lg">
                Start learning free
              </Link>
              <a
                href="#how"
                className="flex items-center gap-2 rounded-[20px] border-2 border-white/60 px-6 py-3.5 font-[family-name:var(--font-heading)] text-xl font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                <FaPlay aria-hidden="true" size={16} />
                See how it works
              </a>
            </div>

            <dl className="mt-11 flex flex-wrap gap-x-10 gap-y-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-[family-name:var(--font-heading)] text-[2.1rem] font-bold leading-none">
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 font-semibold">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 flex-[1_1_420px]">
            <HeroArt />
          </div>
        </section>
      </div>

      <main className="rounded-t-[56px] bg-[var(--background)] px-6 py-24 text-[var(--text)] sm:px-8">
        <div className="shell">
          <section id="how" className="scroll-mt-10">
            <h2 className="reveal text-center text-5xl font-bold text-[var(--accent)]">
              Learn. Practice. Play.
            </h2>
            <p className="reveal muted mx-auto mb-14 mt-3.5 max-w-[560px] text-center text-lg">
              Three steps every student repeats, a few signs at a time.
            </p>
            <StepPanels />
          </section>

          <section id="features" className="mt-28 scroll-mt-10">
            <h2 className="reveal text-center text-[2.6rem] font-bold">
              Everything you need to learn sign language
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ title, text, icon: Icon, tint, soft }, index) => (
                <div
                  key={title}
                  className="reveal lift rounded-[28px] p-7"
                  style={{ background: soft, ["--i" as string]: index % 3 }}
                >
                  <span
                    className="nudge flex h-[52px] w-[52px] items-center justify-center rounded-2xl text-white"
                    style={{ background: tint }}
                  >
                    <Icon aria-hidden="true" size={24} />
                  </span>
                  <h3 className="mb-1.5 mt-4 text-[1.45rem]">{title}</h3>
                  <p className="muted leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="privacy"
            className="reveal mt-24 flex scroll-mt-10 flex-wrap items-center gap-6 rounded-[32px] border-2 border-[var(--border)] bg-[var(--surface)] p-8"
          >
            <span className="sky-wiggle flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-[0_4px_0_var(--accent-deep)] [animation-duration:3.2s]">
              <FaLock aria-hidden="true" size={22} />
            </span>
            <div className="min-w-0 flex-[1_1_320px]">
              <h2 className="text-[1.7rem]">Your camera stays on your device</h2>
              <p className="muted mt-1.5 text-lg">
                Sign recognition runs entirely in the browser. Video is never
                uploaded. Only your scores are saved.{" "}
                <Link
                  href="/privacy-notice"
                  className="font-bold underline"
                  style={{ color: "var(--accent)" }}
                >
                  Read the privacy notice
                </Link>
                .
              </p>
            </div>
          </section>

          <section id="faq" className="mt-28 scroll-mt-10">
            <h2 className="reveal text-center text-[2.6rem] font-bold">
              Sign language questions, answered
            </h2>
            <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4">
              {faqs.map(({ q, a }, index) => (
                <details
                  key={q}
                  style={{ ["--i" as string]: index % 3 }}
                  className="reveal group rounded-[24px] border-2 border-[var(--border)] bg-[var(--background)] px-6 py-5 shadow-[0_4px_0_var(--border)] open:bg-[var(--surface)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-heading)] text-xl font-semibold [&::-webkit-details-marker]:hidden">
                    <h3>{q}</h3>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xl text-[var(--accent)] transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="muted mt-3 text-lg leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="reveal mt-24 flex flex-wrap items-center justify-between gap-7 rounded-[44px] bg-[var(--sun)] px-10 py-14 shadow-[0_8px_0_var(--sun-deep)]">
            <div>
              <h2 className="text-[2.6rem] font-bold text-[var(--ink)]">
                Your first sign takes a minute.
              </h2>
              <p className="mt-2.5 text-lg text-[var(--ink)]/80">
                Free for every student and teacher.
              </p>
            </div>
            <Link
              href="/signup"
              className="rounded-[22px] bg-[var(--sky-deep)] px-8 py-4 font-[family-name:var(--font-heading)] text-xl font-semibold text-white shadow-[0_6px_0_#1B3A94] transition duration-200 hover:-translate-y-1 hover:shadow-[0_9px_0_#1B3A94] active:translate-y-1 active:shadow-[0_2px_0_#1B3A94]"
            >
              Create a free account
            </Link>
          </section>
        </div>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PublicFooter />
    </div>
  );
}
