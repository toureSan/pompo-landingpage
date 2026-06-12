import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';

type LegalDocumentCardProps = {
  to: string;
  title: string;
  description: string;
  accent?: boolean;
};

export function LegalDocumentCard({ to, title, description, accent = false }: LegalDocumentCardProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group flex min-h-[200px] w-full flex-col rounded-2xl p-6 transition sm:min-h-[220px] sm:rounded-3xl sm:p-8',
        accent
          ? 'bg-pompo-orange text-white shadow-[0_8px_32px_rgba(255,138,0,0.25)] hover:bg-pompo-orange-dark'
          : 'border border-black/[0.06] bg-white text-pompo-text shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:border-pompo-orange/30 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]',
      )}
    >
      <h3 className="text-lg font-bold leading-snug sm:text-xl">{title}</h3>
      <p
        className={cn(
          'mt-3 flex-1 text-sm leading-relaxed sm:text-base',
          accent ? 'text-white/90' : 'text-pompo-muted',
        )}
      >
        {description}
      </p>
      <span
        className={cn(
          'mt-5 inline-flex items-center gap-2 text-sm font-semibold sm:text-base',
          accent ? 'text-white' : 'text-pompo-orange',
        )}
      >
        Lire le document
        <ArrowRight
          className="h-4 w-4 transition group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
