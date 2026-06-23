import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPIRO – Task Management with Gamification",
  description:
    "SPIRO is a gamified task-management web app. Complete tasks, level up your virtual pet, and stay productive.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#1F3864",
};

import { ThemeProvider } from "@/components/ThemeProvider";
import RegisterSW from "./register-sw";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-poppins)]">
        <RegisterSW />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
