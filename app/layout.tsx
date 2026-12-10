import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { KonfigurasiSitus } from '@/libs/Option';
import { Header, HeaderSkeleton } from '@/components/Header';
import Footer from '@/components/Footer';
import '@/style/main.css';

export default function RootLayout({ children } : {children: ReactNode;}){
  const config = KonfigurasiSitus();
  return (
    <html lang="id" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      <link rel="shortcut icon" href={config.faviconSitus} type="image/x-icon" />
      <link rel="apple-touch-icon" href={config.faviconSitus} />
    </head>
    <body>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header config={config} />
      </Suspense>
      <main id="main-content" className="container-xl">
        {children}
      </main>
      <Footer config={config} />
    </body>
    </html>
  );
}