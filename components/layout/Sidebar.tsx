"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaCamera } from "react-icons/fa";
import SkyMark from "@/components/brand/SkyMark";
import {
  isActive,
  primaryNav,
  secondaryNav,
  type NavItem,
} from "@/data/navigation";

function NavLink({
  item,
  active,
  quiet = false,
}: {
  item: NavItem;
  active: boolean;
  quiet?: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3.5 rounded-2xl border-2 px-3.5 transition duration-200 hover:translate-x-1 hover:bg-[var(--surface)] ${
        quiet ? "py-2.5 text-[0.95rem] font-bold" : "py-3 font-extrabold"
      }`}
      style={{
        background: active ? "var(--accent-soft)" : undefined,
        borderColor: active
          ? "color-mix(in srgb, var(--accent) 45%, transparent)"
          : "transparent",
        color: active ? "var(--accent)" : quiet ? "var(--muted)" : "var(--text)",
      }}
    >
      <Icon
        aria-hidden="true"
        className={`transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6 ${quiet ? "text-base" : "text-lg"}`}
      />
      <span>{item.title}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full min-h-screen flex-col border-r-2 border-[var(--border)] bg-[var(--background)] px-4 py-7">
      <div className="px-2">
        <SkyMark href="/learning" showTagline={false} />
      </div>

      <nav aria-label="Main" className="mt-8 flex flex-col gap-1">
        {primaryNav.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={isActive(pathname, item.href)}
          />
        ))}

        <div className="divider mx-2 my-3 w-auto" />

        {secondaryNav.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={isActive(pathname, item.href)}
            quiet
          />
        ))}
      </nav>

      <Link
        href="/evaluation"
        className="lift mt-auto block rounded-[22px] border-2 p-4"
        style={{
          background: "color-mix(in srgb, var(--sun) 22%, var(--background))",
          borderColor: "color-mix(in srgb, var(--sun) 60%, var(--background))",
        }}
      >
        <span className="nudge flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sun)] text-[var(--ink)] shadow-[0_3px_0_var(--sun-deep)]">
          <FaCamera aria-hidden="true" />
        </span>
        <span className="mt-3 block font-[family-name:var(--font-heading)] text-lg font-semibold">
          Test yourself
        </span>
        <span className="muted block text-sm font-semibold">
          Sign to the camera and see how you do.
        </span>
      </Link>
    </aside>
  );
}
