import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/pixelify-sans/500.css";
import "./globals.css";
import { PERSON, SITE_URL } from "@/lib/content";
import { StructuredData } from "@/components/structured-data";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PERSON.seoTitle,
    template: `%s | ${PERSON.name}`,
  },
  description: PERSON.seoDescription,
  openGraph: {
    title: PERSON.seoTitle,
    description: PERSON.seoDescription,
    url: SITE_URL,
    siteName: PERSON.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PERSON.seoTitle,
    description: PERSON.seoDescription,
  },
};

export const viewport = {
  themeColor: "#F6F2EA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-paper text-ink`}
      >
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
