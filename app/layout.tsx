import type { ReactNode } from 'react';

export default function RootLayout({ children } : {children: ReactNode;}){
  return (
    <html lang="id" data-scroll-behavior="smooth" suppressHydrationWarning>
    <body>
      <main id="main-content" className="container">
        {children}
      </main>
    </body>
    </html>
  );
}