import type { IconType } from "react-icons";
import {
  FaBookOpen,
  FaBrain,
  FaChartLine,
  FaClipboardCheck,
  FaGamepad,
  FaInfoCircle,
  FaPalette,
  FaShieldAlt,
  FaUser,
  FaVideo,
} from "react-icons/fa";

export type NavItem = {
  title: string;
  href: string;
  icon: IconType;
};

export const primaryNav: NavItem[] = [
  { title: "Learning", href: "/learning", icon: FaBookOpen },
  { title: "Evaluation", href: "/evaluation", icon: FaClipboardCheck },
  { title: "Progress", href: "/progress", icon: FaChartLine },
  { title: "Video tutorials", href: "/tutorials", icon: FaVideo },
  { title: "Games", href: "/games", icon: FaGamepad },
  { title: "Cognitive analysis", href: "/cognitive-analysis", icon: FaBrain },
];

export const secondaryNav: NavItem[] = [
  { title: "About", href: "/about", icon: FaInfoCircle },
  { title: "Profile", href: "/profile", icon: FaUser },
  { title: "Appearance", href: "/color-theory", icon: FaPalette },
  { title: "Privacy notice", href: "/privacy", icon: FaShieldAlt },
];

export const allNav = [...primaryNav, ...secondaryNav];

/** `/learning/3` should light up the `/learning` item. */
export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
