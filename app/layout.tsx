import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JobBoard — Public Job Listings',
  description: 'Browse, post, and manage job listings — no login required.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
