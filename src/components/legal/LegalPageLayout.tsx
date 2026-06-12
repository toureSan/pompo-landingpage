import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { CtaFooter } from '@/components/landing/CtaFooter';
import { Header } from '@/components/landing/Header';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { WaveDivider } from '@/components/landing/WaveDivider';

type LegalPageLayoutProps = {
  title: string;
  version: string;
  subtitle?: string;
  children: ReactNode;
};

export function LegalPageLayout({ title, version, subtitle, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-pompo-cream">
      <Header />
      <main className="w-full pb-10 pt-8 sm:pb-12 sm:pt-10">
        <SectionContainer className="max-w-5xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-pompo-muted transition hover:text-pompo-orange"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Retour à l&apos;accueil
          </Link>

          <p className="mt-6 text-sm font-medium text-pompo-muted">Version du {version}</p>
          <h1 className="mt-2 text-2xl font-extrabold leading-snug tracking-tight text-pompo-text sm:text-3xl md:text-4xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 text-sm leading-relaxed text-pompo-muted sm:text-base">{subtitle}</p>
          ) : null}

          <div className="mt-8 rounded-2xl bg-white p-5 shadow-[0_4px_32px_rgba(0,0,0,0.06)] sm:rounded-3xl sm:p-8 md:p-10">
            {children}
          </div>
        </SectionContainer>
      </main>

      <div className="bg-pompo-cream">
        <WaveDivider fill="#fff0e6" />
      </div>
      <CtaFooter />
    </div>
  );
}
