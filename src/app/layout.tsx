import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Green Valley Villa | Premium Luxury Nature Resort & Booking',
  description: 'Relax. Refresh. Reconnect at Green Valley Villa. Experience the beauty of nature with luxury, comfort, and privacy.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-[#08140B] text-[#F8FAF8] antialiased selection:bg-[#1E5631] selection:text-white">
        {children}
      </body>
    </html>
  );
}
