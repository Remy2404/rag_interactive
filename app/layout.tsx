import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Khmer } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKhmer = Noto_Sans_Khmer({
  subsets: ["khmer"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khmer",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | RAG Academy",
    default: "RAG Academy — Interactive RAG Engineering",
  },
  description:
    "សៀវភៅសិក្សាអន្តរកម្មអំពី RAG Engineering ពីមូលដ្ឋានរហូតដល់កម្រិតខ្ពស់ — Interactive RAG Engineering textbook with Khmer explanations, mathematical visualizations, and runnable Python.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="km"
      className={`${inter.variable} ${notoSansKhmer.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
