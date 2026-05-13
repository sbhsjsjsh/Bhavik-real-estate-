import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bhavik Real Estate Chandigarh | Bhavik Property in Chandigarh',
  description: 'Find verified flats, plots, and apartments in Chandigarh with Bhavik Real Estate at affordable prices and trusted property deals.',
  verification: {
    google: 'ZS7Ji6uzAvCK4ZWV-kfNVwciVcpp0w9o9JPaGPKRc4Q',
  },
  icons: {
    icon: 'https://i.ibb.co/TMMHyDXZ/file-00000000673c72078673207fb996d3d0.png',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans text-slate-900 bg-slate-50 antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
