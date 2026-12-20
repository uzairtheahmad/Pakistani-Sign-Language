import "./globals.css";
import type { Metadata } from "next";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { Fredoka, Nunito } from "next/font/google";
import ModalProvider from "@/components/common/ModalProvider";
import { ThemeProvider, themeModeScript } from "@/components/theme/ThemeContext";

// Sky Path: rounded, friendly type that stays readable for young learners.
const nunito = Nunito({ subsets: ["latin"], variable: "--font-body" });

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Learn Pakistan Sign Language (PSL) Online Free | Sign Language Alphabet",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  category: "education",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_PK",
    url: "/",
    title: "Learn Pakistan Sign Language (PSL) Online Free",
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1049, height: 842, alt: "Students learning sign language in a classroom in Peshawar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Pakistan Sign Language (PSL) Online Free",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${nunito.variable} ${fredoka.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeModeScript }} />
      </head>
      <body suppressHydrationWarning>
        <ModalProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </ModalProvider>
      </body>
    </html>
  );
}
