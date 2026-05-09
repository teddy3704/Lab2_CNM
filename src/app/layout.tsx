import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { profile } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Full-stack Next.js Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description:
    `${profile.name} (${profile.studentId}) - portfolio cá nhân full-stack được xây dựng bằng Next.js App Router, Tailwind CSS và TypeScript cho bài thực hành số 2.`,
  keywords: [
    profile.name,
    profile.studentId,
    "Next.js portfolio",
    "App Router",
    "Server Actions",
    "Tailwind CSS",
  ],
  openGraph: {
    title: `${profile.name} | Full-stack Next.js Portfolio`,
    description: profile.headline,
    siteName: `${profile.name} Portfolio`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-background text-foreground">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-primary/18 blur-3xl" />
          <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-secondary/18 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-dark/12 blur-3xl" />
          <div className="absolute inset-x-[12%] top-24 h-24 rounded-full bg-white/26 blur-3xl" />
        </div>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="relative flex-1 pb-4">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
