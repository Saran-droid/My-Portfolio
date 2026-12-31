import type { Metadata } from 'next';
import {
  Instrument_Serif,
  Space_Grotesk,
  JetBrains_Mono,
  Noto_Sans_JP,
  Noto_Serif_JP,
} from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/language-provider';
import { SmoothScroll } from '@/components/lab/SmoothScroll';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-jp',
});

export const metadata: Metadata = {
  title: 'Saranragav J U — Field Notes | Gen AI Engineering Monograph',
  description:
    'Interactive 3D & editorial portfolio experiment for Saranragav J U — Early-career Gen AI Engineer building LangGraph agents, RAG systems, MCP servers, and Playwright pipelines.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansJP.variable} ${notoSerifJP.variable}`}
    >
      <body className="antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
