"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allNav, isActive } from "@/data/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Sections"
      className="flex gap-2 overflow-x-auto border-b-2 border-[var(--border)] bg-[var(--background)] px-4 py-3 lg:hidden"
    >
      {allNav.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="flex shrink-0 items-center gap-2 rounded-full border-2 px-3.5 py-2 text-sm font-extrabold transition"
            style={{
              borderColor: active ? "var(--accent)" : "var(--border)",
              background: active ? "var(--accent-soft)" : "var(--background)",
              color: active ? "var(--accent)" : "var(--muted)",
            }}
          >
            <Icon aria-hidden="true" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
