import type { Metadata } from "next";
import "./globals.css";
import { ProjectProvider } from "@/context/ProjectContext";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "DreamHome AI — AI Home Construction Planning & Cost Estimator",
  description:
    "Generate 2D floor plans, verify vehicle parking clearances, and estimate city-indexed home construction costs in under 2 minutes.",
  keywords: [
    "floor plan generator",
    "home construction cost estimator",
    "house planning AI",
    "bengaluru house construction",
    "vastu floor plan",
    "30x40 house plan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#0b1120] text-slate-100 font-sans antialiased">
        <AuthProvider>
          <ProjectProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
          </ProjectProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
