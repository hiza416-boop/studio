import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Transibèria Logistics | Transport de Mercaderies Nacional i Internacional',
  description: 'TRANSIBÈRIA LOGISTICS, SL: Experts en transport de mercaderies per carretera. Oferim serveis de càrrega completa, fraccionada, urgent, frigorífic i ADR. Cobertura nacional i internacional.',
  keywords: 'transport mercaderies, logística, càrrega completa, càrrega fraccionada, transport urgent, transport frigorífic, ADR, Transibèria, carretera, nacional, internacional',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ca">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
