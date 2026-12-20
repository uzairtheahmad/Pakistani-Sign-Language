"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/privacy-notice", label: "Privacy" },
];

/** Header links on the blue hero; the current page keeps its sun bar. */
export default function PublicNav() {
  const pathname = usePathname();

  // On the homepage, section links glide to their section. Left to the
  // router they wait for it, glide part way, then jump the rest.
  function glideToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (pathname !== "/" || !href.startsWith("/#")) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = href.slice(2);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.pushState(window.history.state, "", `#${id}`);
  }

  return (
    <nav
      aria-label="Main"
      className="hidden gap-7 text-base font-bold text-white md:flex"
    >
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="nav-link"
          onClick={(event) => glideToSection(event, href)}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
