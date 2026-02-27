import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GeM | Placeholder Meta Title',
  description: 'Placeholder meta description for GeM UI clone',
  openGraph: {
    title: 'GeM | Placeholder Meta Title',
    description: 'Placeholder meta description for GeM UI clone',
    url: 'https://gem.gov.in/',
    siteName: 'GeM',
    type: 'website'
  },
  alternates: {
    canonical: 'https://gem.gov.in/'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
