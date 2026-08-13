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
];
