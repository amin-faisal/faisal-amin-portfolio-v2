import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { display, mono } from "@/lib/fonts";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faisal Amin — Designer & Developer",
  description: "Motion-led web experiences built with Next.js, Lenis & GSAP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
