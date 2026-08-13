import Link from "next/link";
import { FaGamepad } from "react-icons/fa";
import PageHeader from "@/components/common/PageHeader";
import { games } from "@/data/games";

export default function GamesPage() {
  return (
    <>
      <PageHeader
        title="Games"
        description="Practice that does not feel like practice. More will be added over time."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {games.map((game) =>
          game.available ? (
            <Link key={game.id} href={game.href} className="card-interactive block">
              <span className="text-xl" style={{ color: "var(--accent)" }}>
                <FaGamepad aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-semibold">{game.name}</h2>
              <p className="muted mt-2 text-sm">{game.description}</p>
              <p className="faint mt-4 text-xs">Play now</p>
            </Link>
          ) : (
            <div key={game.id} className="card opacity-60">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xl" style={{ color: "var(--accent)" }}>
                  <FaGamepad aria-hidden="true" />
                </span>
                <span className="tag">Coming soon</span>
              </div>
              <h2 className="mt-4 text-base font-semibold">{game.name}</h2>
              <p className="muted mt-2 text-sm">{game.description}</p>
            </div>
          )
        )}
      </div>
    </>
  );
}
