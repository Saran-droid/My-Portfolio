import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

const notoJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-jp',
});

export const metadata: Metadata = {
  title: 'Saranragav J U — Gen AI Engineer | LangGraph, RAG, MCP',
  description:
    'Early-career Gen AI Engineer building LangGraph agents, RAG systems, MCP tool-calling servers, and Playwright automation pipelines. Available immediately for remote roles worldwide & Japan.',
  keywords: [
    'Gen AI Engineer',
    'AI Engineer',
    'LangGraph',
    'LangChain',
    'RAG',
    'MCP',
    'FastAPI',
    'Playwright',
    'Groq',
    'NVIDIA NIM',
    'Saranragav J U',
  ],
  authors: [{ name: 'Saranragav J U' }],
  openGraph: {
    title: 'Saranragav J U — Gen AI Engineer',
    description:
      'Building LangGraph agents, RAG pipelines, and MCP tool-calling systems. English & Japanese (JLPT N5 / N4 taken) résumés available.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrains.variable} ${notoJP.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
