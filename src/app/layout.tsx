import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Cloud Neon Club | MCA Department Official Club",
  description:
    "Official website of Cloud Neon Club — the MCA department's student-run club. Events, hackathons, cultural nights, sports, and community building.",
  keywords: [
    "Cloud Neon Club",
    "MCA Club",
    "MCA Department",
    "College Club",
    "Student Events",
    "Hackathon",
    "Cultural Club",
    "Tech Club",
    "MCA Community",
  ],
  authors: [{ name: "Cloud Neon Club Executive Council" }],
};

import QueryProvider from "@/shared/providers/query-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark scroll-smooth max-w-full overflow-x-hidden`}>
      <body suppressHydrationWarning className="bg-background text-foreground antialiased selection:bg-neon-cyan/30 selection:text-white max-w-full overflow-x-hidden">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
