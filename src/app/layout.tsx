import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "QA Creator — AI-Powered Question & Answer Generator",
  description:
    "Upload PDFs or images and generate categorized questions and answers using AI. Export as PDF or share via WhatsApp.",
  keywords: ["QA generator", "AI questions", "PDF quiz", "study tool", "exam prep"],
  openGraph: {
    title: "QA Creator — AI-Powered Question & Answer Generator",
    description: "Transform documents into intelligent Q&A with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
