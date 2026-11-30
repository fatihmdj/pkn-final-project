import '@/app/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Peta Wisata Solo',
  description: 'Interactive map of tourism spots in Solo',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full">
      <body className="h-full bg-gray-100 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
