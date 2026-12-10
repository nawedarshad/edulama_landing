import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduLama — Practical AI Skills, Automation & Freelancing Education',
  description:
    'EduLama helps working professionals, freelancers, students, and business owners learn practical AI tools, no-code automation, and side-income workflows without coding.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
