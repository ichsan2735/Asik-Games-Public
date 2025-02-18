import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "Asik Games",
  description: "A Clone to Epic Games",
  icons: {
    icon: '/logo.svg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-theme="sunset" lang="en">
      <body
        className={`${inter.variable}`}
      >
        <div className="flex justify-center items-center min-h-screen bg-zinc-950">
          {children}

        </div>
      </body>
    </html>
  );
}
