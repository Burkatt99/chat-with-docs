import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chat With Your Docs",
  description: "AI-powered document chat — ask questions about your PDFs",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" className={cn("h-full antialiased", inter.variable)}>
      <body className={cn("h-full bg-background text-foreground font-sans")}>
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
