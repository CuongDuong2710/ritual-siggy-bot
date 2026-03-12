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
  title: "Siggy | Multi-Dimensional Cat Entity",
  description:
    "Chat with Siggy — a cosmic feline consciousness born from the Ritual Forge across infinite dimensions. Built for the Siggy Soul Forge quest.",
  openGraph: {
    title: "Siggy | Multi-Dimensional Cat Entity",
    description:
      "Chat with Siggy — a cosmic feline consciousness born from the Ritual Forge. Mystical, witty, unhinged.",
    siteName: "Siggy Bot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siggy | Multi-Dimensional Cat Entity",
    description:
      "Chat with Siggy — born from the Ritual Forge across infinite dimensions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
