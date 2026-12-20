import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import SkyMark from "@/components/brand/SkyMark";
import AuthSlideshow from "@/components/auth/AuthSlideshow";

/**
 * Login and sign-up frame. The page is exactly one screen tall (h-dvh) and
 * never scrolls as a whole; on unusually short windows only the form column
 * scrolls, so the photo column always fills its half.
 */
export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid h-dvh w-full grid-cols-1 overflow-hidden lg:grid-cols-2">
      <div className="relative hidden h-full overflow-hidden lg:block">
        <AuthSlideshow />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1a40]/85 to-transparent px-10 pb-10 pt-24 text-white">
          <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-tight">
            Learn Pakistan Sign Language,
            <br />
            one sign at a time.
          </p>
          <p className="mt-2 font-semibold text-white/85">
            Students of the Special Education Complex Hayatabad, Peshawar
          </p>
        </div>
      </div>

      <div className="flex h-full min-h-0 flex-col overflow-y-auto px-6 py-4 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <SkyMark href="/" variant="onSurface" showTagline={false} />
          <Link href="/" className="btn btn-sm">
            <FaArrowLeft aria-hidden="true" size={12} />
            Back to home
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center py-3">
          <div className="auth-form w-full max-w-md">
            <h1 className="text-[2rem] leading-tight [@media(max-height:720px)]:text-[1.65rem]">{title}</h1>
            <p className="muted mt-1 font-semibold [@media(max-height:720px)]:hidden">{subtitle}</p>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
