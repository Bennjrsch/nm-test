import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Script from "next/script";

const geistSans = Geist({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} bg-white antialiased min-h-screen flex flex-col`}>
        <NavBar />

        <main className="flex-grow">
          {children}
        </main>
        <Script
          src="https://www.instagram.com/embed.js"
          strategy="lazyOnload"
        />

      </body>
    </html>
  );
}