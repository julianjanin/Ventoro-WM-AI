import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host");
  const host = forwardedHost ?? requestHeaders.get("host");
  const proto =
    requestHeaders.get("x-forwarded-proto") ??
    (host?.includes("localhost") ? "http" : "https");
  const metadataBase = host
    ? new URL(`${proto}://${host}`)
    : new URL("http://localhost:3000");

  return {
    metadataBase,
    title: "Ventoro Tech | Insurance operations command center",
    description:
      "A live insurance operations workspace for agencies and policyholders with backend machines for intake, claims, renewals, and portal search.",
    openGraph: {
      title: "Ventoro Tech | Insurance operations command center",
      description:
        "A live insurance operations workspace for agencies and policyholders with backend machines for intake, claims, renewals, and portal search.",
      images: [
        {
          url: "/og.png",
          width: 1600,
          height: 900,
          alt: "Ventoro Tech insurance operations command center",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Ventoro Tech | Insurance operations command center",
      description:
        "A live insurance operations workspace for agencies and policyholders with backend machines for intake, claims, renewals, and portal search.",
      images: ["/og.png"],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    themeColor: "#08111d",
  };
}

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

