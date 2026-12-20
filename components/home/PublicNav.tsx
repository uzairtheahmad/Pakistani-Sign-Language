"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
