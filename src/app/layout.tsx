import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PennyWiseKids — Invest, Learn, and Grow",
  description:
    "PennyWiseKids helps parents open custodial investing for kids ages 6+, with fun lessons in saving, investing, and stocks.",
  metadataBase: new URL("https://pennywisekids.com"),
  openGraph: {
    title: "PennyWiseKids — Invest, Learn, and Grow",
    description: "PennyWiseKids helps parents open custodial investing for kids ages 6+, with fun lessons in saving, investing, and stocks.",
    url: "https://pennywisekids.com",
    siteName: "PennyWiseKids",
  },
};

import Navbar from "./_components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
