import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { BACKEND_API_BASE_URL } from "@/lib/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Title, description and favicon come from the school's own Website Settings
// (school name, about text, header logo), so one build serves any school.
// API_INTERNAL_BASE_URL lets the server skip the public round-trip, e.g.
// http://127.0.0.1:7980/api; without it the public API URL is used.
export async function generateMetadata(): Promise<Metadata> {
  const fallback: Metadata = { title: "School Portal", description: "School website and management portal." };
  try {
    const base = process.env.API_INTERNAL_BASE_URL || BACKEND_API_BASE_URL;
    const response = await fetch(`${base}/v1/website-content`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return fallback;
    const result = (await response.json())?.result;
    const name: string = result?.setting?.schoolName?.trim() || "";
    if (!name) return fallback;
    const logo: string = result?.header?.logoUrl?.trim() || "";
    return {
      title: name,
      description: result?.setting?.aboutText?.trim() || `${name} — school website and management portal.`,
      ...(logo ? { icons: { icon: logo } } : {}),
    };
  } catch {
    return fallback;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
