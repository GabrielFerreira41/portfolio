import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import ConversationProvider from "@/components/ConversationProvider";
import FloatingAssistant from "@/components/FloatingAssistant";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Gabriel Ferreira | IA et data science", template: "%s | Gabriel Ferreira" },
  description:
    "Portfolio de Gabriel Ferreira, étudiant à la maîtrise en IA à l’Université de Montréal : LLM, NLP, machine learning et produits déployés.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConversationProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <FloatingAssistant />
        </ConversationProvider>
        <Analytics />
      </body>
    </html>
  );
}