import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Newsreader, Red_Hat_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EduLama — Build Your Side Income Using AI | Live Workshop',
  description:
    'Learn how to use AI to build digital products, work faster, and explore freelancing. Live 90-minute practical workshop for ₹49 one-time registration.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${newsreader.variable} ${redHatMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased overflow-x-hidden selection:bg-light-primary-container selection:text-light-on-primary-container">
        {children}
      </body>
    </html>
  );
}
