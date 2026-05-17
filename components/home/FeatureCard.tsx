import Link from "next/link";
import { IconType } from "react-icons";

type FeatureCardProps = {
  title: string;
  subtitle: string;
  href: string;
  icon: IconType;
};

export default function FeatureCard({
  title,
  subtitle,
  href,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:-translate-y-px hover:border-accent hover:shadow-[var(--shadow-card)]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent-soft text-accent">
          <Icon className="text-lg" />
        </div>

        <div className="min-w-0">
          <h3 className="text-base font-semibold tracking-tight text-fg">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-fg-body">
            {subtitle}
          </p>
        </div>
      </div>
    </Link>
  );
}
