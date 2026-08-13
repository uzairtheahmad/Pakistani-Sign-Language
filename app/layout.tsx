import "./globals.css";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import ModalProvider from "@/components/common/ModalProvider";
import { ThemeProvider, themeModeScript } from "@/components/theme/ThemeContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Pakistan Sign Lang",
  description: "Learn Pakistan Sign Language at your own pace.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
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
