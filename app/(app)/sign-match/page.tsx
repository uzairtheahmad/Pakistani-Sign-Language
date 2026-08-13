"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import { availableSigns } from "@/data/availableSigns";

type Difficulty = "easy" | "medium" | "hard";

type Card = {
  /** Unique per card. Two cards of a pair share `signId`, not this. */
  key: string;
  signId: string;
  face: "image" | "letter";
  name: string;
  modelLabel: string;
  imagePath: string;
};

/* `board` holds the grid classes plus a max width: without the cap a 12-card
   board stretches to the full page and each card ends up the size of a poster. */
const DIFFICULTIES: Record<
  Difficulty,
  { label: string; pairs: number; board: string }
> = {
  easy: {
    label: "Easy",
    pairs: 6,
    board: "max-w-2xl grid-cols-3 sm:grid-cols-4",
  },
  medium: {
    label: "Medium",
    pairs: 8,
    board: "max-w-2xl grid-cols-4",
  },
  hard: {
    label: "Hard",
    pairs: 10,
    board: "max-w-3xl grid-cols-4 sm:grid-cols-5",
  },
};

const BEST_STORAGE_KEY = "signMatchBest";

/** Cards stay face up this long after a wrong pair before flipping back. */
const MISMATCH_DELAY = 900;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function buildDeck(difficulty: Difficulty): Card[] {
  const picked = shuffle(availableSigns).slice(0, DIFFICULTIES[difficulty].pairs);

  const cards = picked.flatMap((sign): Card[] => [
    {
      key: `${sign.id}-image`,
      signId: sign.id,
      face: "image",
      name: sign.name,
      modelLabel: sign.modelLabel,
      imagePath: sign.imagePath,
    },
    {
      key: `${sign.id}-letter`,
      signId: sign.id,
      face: "letter",
      name: sign.name,
      modelLabel: sign.modelLabel,
      imagePath: sign.imagePath,
    },
  ]);

  return shuffle(cards);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;

  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

export default function SignMatchPage() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");

  /* The deck is shuffled, so it can only be built on the client: building it
     during render would give the server and the browser different boards. */
  const [deck, setDeck] = useState<Card[] | null>(null);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState<Partial<Record<Difficulty, number>>>({});

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pairs = DIFFICULTIES[difficulty].pairs;
  const won = deck !== null && matched.length === pairs;

  const startGame = useCallback((next: Difficulty) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setDifficulty(next);
    setDeck(buildDeck(next));
    setFlipped([]);
    setMatched([]);
    setWrongPair([]);
    setMoves(0);
    setStreak(0);
    setBestStreak(0);
    setSeconds(0);
    setRunning(false);
  }, []);

  useEffect(() => {
    startGame("easy");
  }, [startGame]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(BEST_STORAGE_KEY);
      if (stored) setBest(JSON.parse(stored));
    } catch {
      /* A corrupt or unavailable store just means no best times to show. */
    }
  }, []);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function recordBest(time: number) {
    setBest((prev) => {
      const previous = prev[difficulty];
      if (previous !== undefined && previous <= time) return prev;

      const next = { ...prev, [difficulty]: time };

      try {
        localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* Not being able to persist the best time is not worth failing on. */
      }

      return next;
    });
  }

  function handleFlip(card: Card) {
    if (!deck || won) return;
    if (timeoutRef.current) return; // A mismatch is still being shown.
    if (matched.includes(card.signId)) return;
    if (flipped.includes(card.key)) return;

    if (!running) setRunning(true);

    if (flipped.length === 0) {
      setFlipped([card.key]);
      return;
    }

    const firstKey = flipped[0];
    const first = deck.find((item) => item.key === firstKey);

    setFlipped([firstKey, card.key]);
    setMoves((prev) => prev + 1);

    if (first && first.signId === card.signId) {
      const nextMatched = [...matched, card.signId];

      setMatched(nextMatched);
      setFlipped([]);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((current) => Math.max(current, next));
        return next;
      });

      // That was the last pair: stop the clock and keep the time if it is a best.
      if (nextMatched.length === pairs) {
        setRunning(false);
        recordBest(seconds);
      }

      return;
    }

    setStreak(0);
    setWrongPair([firstKey, card.key]);

    timeoutRef.current = setTimeout(() => {
      setFlipped([]);
      setWrongPair([]);
      timeoutRef.current = null;
    }, MISMATCH_DELAY);
  }

  const accuracy = useMemo(() => {
    if (moves === 0) return 100;
    return Math.round((matched.length / moves) * 100);
  }, [matched.length, moves]);

  const bestForDifficulty = best[difficulty];

  return (
    <>
      <PageHeader
        title="Sign Match"
        description="Flip two cards at a time and pair each hand sign with its letter. Clear the board in as few moves as you can."
        backHref="/games"
        backLabel="Games"
        actions={
          <button
            type="button"
            onClick={() => startGame(difficulty)}
            className="btn btn-primary"
          >
            New game
          </button>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {(Object.keys(DIFFICULTIES) as Difficulty[]).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => startGame(level)}
            className={level === difficulty ? "btn btn-sm btn-accent" : "btn btn-sm"}
          >
            {DIFFICULTIES[level].label} · {DIFFICULTIES[level].pairs} pairs
          </button>
        ))}
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="stat">
          <p className="faint text-xs">Time</p>
          <p className="mt-1 text-lg font-semibold">{formatTime(seconds)}</p>
        </div>
        <div className="stat">
          <p className="faint text-xs">Moves</p>
          <p className="mt-1 text-lg font-semibold">{moves}</p>
        </div>
        <div className="stat">
          <p className="faint text-xs">Pairs found</p>
          <p className="mt-1 text-lg font-semibold">
            {matched.length} / {pairs}
          </p>
        </div>
        <div className="stat">
          <p className="faint text-xs">Streak</p>
          <p className="mt-1 text-lg font-semibold">
            {streak}
            {bestStreak > 0 && (
              <span className="faint ml-2 text-xs font-normal">
                best {bestStreak}
              </span>
            )}
          </p>
        </div>
      </div>

      {won && (
        <div
          className="animate-pop card mb-6 text-center"
          style={{ borderColor: "var(--accent)" }}
          role="status"
        >
          <h2 className="section-title" style={{ color: "var(--accent)" }}>
            Board cleared!
          </h2>
          <p className="muted mt-2 text-sm">
            {pairs} pairs in {moves} moves and {formatTime(seconds)} · {accuracy}%
            accuracy
            {bestForDifficulty !== undefined && (
              <> · best on {DIFFICULTIES[difficulty].label.toLowerCase()}{" "}
                {formatTime(bestForDifficulty)}</>
            )}
          </p>
          <button
            type="button"
            onClick={() => startGame(difficulty)}
            className="btn btn-primary mt-4"
          >
            Play again
          </button>
        </div>
      )}

      <div className={`grid gap-3 ${DIFFICULTIES[difficulty].board}`}>
        {deck?.map((card) => {
          const isMatched = matched.includes(card.signId);
          const isFaceUp = isMatched || flipped.includes(card.key);
          const isWrong = wrongPair.includes(card.key);

          return (
            <button
              key={card.key}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={
                isFaceUp ? `${card.modelLabel} ${card.face}` : "Hidden card"
              }
              aria-pressed={isFaceUp}
              disabled={isMatched || won}
              className="relative aspect-[3/4] w-full"
              style={{ perspective: "900px", cursor: isMatched ? "default" : undefined }}
            >
              <span
                className="absolute inset-0 block transition-transform duration-300"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFaceUp ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Back */}
                <span
                  className="absolute inset-0 flex items-center justify-center rounded-[var(--radius-card)] border text-2xl"
                  style={{
                    backfaceVisibility: "hidden",
                    borderColor: "var(--border)",
                    background: "var(--surface-2)",
                    color: "var(--faint)",
                  }}
                >
                  ✋
                </span>

                {/* Front */}
                <span
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] border"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    background: "var(--background)",
                    borderColor: isWrong
                      ? "var(--danger)"
                      : isMatched
                        ? "var(--accent)"
                        : "var(--border-strong)",
                    opacity: isMatched ? 0.65 : 1,
                  }}
                >
                  {card.face === "image" ? (
                    <img
                      src={card.imagePath}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <span className="text-3xl leading-none">{card.name}</span>
                      <span className="muted mt-2 px-1 text-center text-xs">
                        {card.modelLabel}
                      </span>
                    </>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="faint mt-6 text-xs">
        Each pair is one hand sign and the Urdu letter it stands for.
        {bestForDifficulty !== undefined && (
          <> Your best {DIFFICULTIES[difficulty].label.toLowerCase()} time is{" "}
            {formatTime(bestForDifficulty)}.</>
        )}
      </p>
    </>
  );
}
