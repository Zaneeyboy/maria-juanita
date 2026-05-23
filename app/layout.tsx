import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mariajuanita.ca'),
  title: 'Maria Juanita',
  description: 'Maria Juanita — curated events, island adventures, and private chef experiences. Follow us on Instagram.',
  openGraph: {
    title: 'Maria Juanita',
    description: 'Curated events, island adventures, and private chef experiences.',
    type: 'website',
    url: 'https://mariajuanita.ca',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maria Juanita',
    description: 'Curated events, island adventures, and private chef experiences.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${playfair.variable} ${lato.variable} h-full antialiased`}>
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
