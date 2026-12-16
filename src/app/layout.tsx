import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";

import { config as faConfig } from "@fortawesome/fontawesome-svg-core";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import BottomNavbar from "@/components/BottomNavbar";
import { Toaster } from "@/components/ui/sonner";

faConfig.autoAddCss = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Levi Indrajaya Sutantio",
  description: "Personal Website Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <Toaster position="top-center" richColors closeButton />
        <main className="pb-28">{children}</main>
        <BottomNavbar />
      </body>
    </html>
  );
}
