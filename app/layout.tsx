import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ventoro Tech | Wealth management intelligence workspace",
  description:
    "A private-client intelligence workspace for wealth management teams that need clearer reviews, source-linked evidence, and advisor-controlled recommendations.",
  openGraph: {
    title: "Ventoro Tech | Wealth management intelligence workspace",
    description:
      "A private-client intelligence workspace for wealth management teams that need clearer reviews, source-linked evidence, and advisor-controlled recommendations.",
    images: [
      {
        url: "/og.png",
        width: 1600,
        height: 900,
        alt: "Ventoro Tech wealth management intelligence workspace",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ventoro Tech | Wealth management intelligence workspace",
    description:
      "A private-client intelligence workspace for wealth management teams that need clearer reviews, source-linked evidence, and advisor-controlled recommendations.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${fraunces.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
