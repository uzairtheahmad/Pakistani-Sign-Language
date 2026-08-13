export type Game = {
  id: string;
  name: string;
  description: string;
  href: string;
  available: boolean;
};

export const games: Game[] = [
  {
    id: "runway",
    name: "Runway",
    description:
      "An endless runner. Jump to collect sign flash cards and dodge the blocks in your lane.",
    href: "/runway",
    available: true,
  },
  {
    id: "sign-match",
    name: "Sign Match",
    description:
      "A memory game. Flip cards two at a time and pair every hand sign with the letter it stands for.",
    href: "/sign-match",
    available: true,
  },
];
