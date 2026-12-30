import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/onest.woff2",
  variable: "--font-sans",
  weight: "400 600",
});

const mono = localFont({
  src: "./fonts/plex.woff2",
  variable: "--font-mono",
  weight: "400",
});

const wordmark = localFont({
  src: "./fonts/serif.woff2",
  variable: "--font-wordmark",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Zelantric | Crafted with Purpose",
  description:
    "A UAE-based business development and consultancy group specialising in brand IP, licensing and strategic partnerships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${wordmark.variable}`}>
      <body>{children}</body>
    </html>
  );
}
