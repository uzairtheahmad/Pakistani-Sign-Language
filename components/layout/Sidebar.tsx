"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isActive,
  primaryNav,
  secondaryNav,
  type NavItem,
} from "@/data/navigation";

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className="flex items-center gap-3 rounded-[10px] px-4 py-3 text-sm font-medium transition"
      style={{
        background: active ? "var(--surface-2)" : "transparent",
        color: active ? "var(--accent)" : "var(--muted)",
      }}
    >
      <span className="text-base">
        <Icon aria-hidden="true" />
      </span>
      <span>{item.title}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full min-h-screen flex-col border-r border-[var(--border)] bg-[var(--background)] px-4 py-8">
      <Link href="/learning" className="flex flex-col items-center gap-2 px-2">
        <span className="text-2xl font-bold tracking-[-0.02em]">PSL</span>
        <span className="faint text-center text-[0.65rem] uppercase tracking-[0.14em]">
          Pakistan Sign Language
        </span>
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-1">
        {primaryNav.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={isActive(pathname, item.href)}
          />
        ))}

        <div className="divider my-4" />

        {secondaryNav.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={isActive(pathname, item.href)}
          />
        ))}
      </nav>
    </aside>
  );
}
