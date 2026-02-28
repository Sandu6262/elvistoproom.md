import type { Metadata } from 'next';
import { Bebas_Neue, Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { ModalProvider } from '@/context/ModalContext';
import CustomCursor from '@/components/CustomCursor';
import ReservationModal from '@/components/ReservationModal';

const bebasNeue = Bebas_Neue({
  weight: '400',
  variable: '--font-bebas',
  subsets: ['latin'],
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ELVIS Craft Brewery Taproom',
  description: 'Bere artizanală · Taproom · Muzică live',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${bebasNeue.variable} ${playfairDisplay.variable} ${dmSans.variable}`}>
      <body>
        <ModalProvider>
          <CustomCursor />
          {children}
          <ReservationModal />
        </ModalProvider>
      </body>
    </html>
  );
}
