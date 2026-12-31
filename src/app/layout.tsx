import type { Metadata } from 'next';
import { Syne, IBM_Plex_Sans, IBM_Plex_Mono, Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/language-provider';

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-syne',
});

const ibmSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-sans',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
});

const notoJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
});

export const metadata: Metadata = {
  title: 'Saranragav J U // Field Console v3 — Gen AI Engineer',
  description:
    'Interactive 3D terrain console & command-driven portfolio for Saranragav J U — LangGraph agents, RAG systems, MCP servers, Playwright pipelines.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${ibmSans.variable} ${ibmMono.variable} ${notoJP.variable}`}
    >
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
