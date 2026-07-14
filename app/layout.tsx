import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Preloader } from '@/components/animations/Preloader';
import { SmoothScroll } from '@/components/animations/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Riziq Fahrezzi - Digital Sanctuary',
  description: 'A cinematic, nature-inspired interactive personal website combining mountain aesthetics, immersive motion, and musical atmospheres.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                const originalFetch = window.fetch;
                try {
                  Object.defineProperty(window, 'fetch', {
                    configurable: true,
                    enumerable: true,
                    get: function() { return originalFetch; },
                    set: function(v) { /* Ignore fetch polyfills that try to overwrite window.fetch */ }
                  });
                } catch (e) {
                  console.warn('Could not redefine window.fetch', e);
                }
              }
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans bg-[#050505] text-white antialiased">
        <Preloader />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
