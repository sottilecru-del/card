import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cosmetic Packaging Manufacturer in India | Solar Print Process Pvt. Ltd.',
  description: 'Solar Print Process Pvt. Ltd. is a trusted cosmetic packaging manufacturer in Noida, delivering custom beauty packaging for India and global beauty brands.',
  openGraph: {
    title: 'Solar Print Process Pvt. Ltd. | Custom Beauty Packaging',
    description: 'Luxury cosmetic packaging manufacturer with 51+ years expertise.',
    url: 'https://www.solarprintprocess.com/',
    type: 'article'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
