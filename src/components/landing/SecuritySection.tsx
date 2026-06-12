import { Shield } from 'lucide-react';

import { LegalDocumentCard } from '@/components/landing/LegalDocumentCard';
import { MotionReveal } from '@/components/landing/MotionReveal';
import { SectionContainer } from '@/components/landing/SectionContainer';
import { WaveDivider } from '@/components/landing/WaveDivider';
import { LEGAL_DOCUMENTS } from '@/constants/legalDocuments';

export function SecuritySection() {
  return (
    <section id="securite" className="w-full bg-white pb-0 pt-10 sm:pt-12">
      <SectionContainer className="pb-10 sm:pb-12">
        <MotionReveal className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-pompo-peach shadow-sm">
            <Shield className="h-7 w-7 text-pompo-orange" aria-hidden />
          </div>
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-pompo-text sm:text-3xl md:text-4xl">
            La sécurité de votre{' '}
            <span className="text-pompo-orange">famille avant tout</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-pompo-muted sm:text-lg">
            Pompo n&apos;est pas un service de garde d&apos;enfants. Nous mettons tout en œuvre pour
            protéger les familles avec des outils de signalement, de blocage et une modération active.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.1} className="mt-8 sm:mt-10">
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {LEGAL_DOCUMENTS.map((doc) => (
              <LegalDocumentCard
                key={doc.to}
                to={doc.to}
                title={doc.title}
                description={doc.description}
                accent={doc.accent}
              />
            ))}
          </div>
        </MotionReveal>
      </SectionContainer>

      <WaveDivider fill="#fff0e6" />
    </section>
  );
}
