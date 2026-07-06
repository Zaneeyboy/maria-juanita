import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import { Toaster } from 'sonner';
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
    <html lang='en' className={`${playfair.variable} ${lato.variable} h-full antialiased scroll-smooth`}>
      <body className='min-h-full flex flex-col'>
        {children}
        <Toaster
          richColors
          theme='dark'
          position='bottom-right'
          toastOptions={{
            classNames: {
              toast: 'rounded-xl border border-amber-700/50 shadow-lg',
              title: 'font-semibold',
              description: 'text-xs text-zinc-300',
            },
          }}
        />
      </body>
    </html>
  );
}
