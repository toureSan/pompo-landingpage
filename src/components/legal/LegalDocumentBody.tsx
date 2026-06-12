import type { LegalSection } from '@/types/legal';

type LegalDocumentBodyProps = {
  sections: LegalSection[];
};

export function LegalDocumentBody({ sections }: LegalDocumentBodyProps) {
  return (
    <div className="space-y-8 sm:space-y-10">
      {sections.map((section) => (
        <article
          key={section.id}
          id={section.id}
          className="border-b border-black/[0.06] pb-8 last:border-b-0 last:pb-0 sm:pb-10"
        >
          <h2 className="text-lg font-bold text-pompo-text sm:text-xl">{section.title}</h2>

          {section.intro ? (
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-pompo-muted sm:text-base">
              {section.intro}
            </p>
          ) : null}

          {section.bullets?.length ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-pompo-muted sm:text-base">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}

          {section.subsections?.map((subsection) => (
            <div key={subsection.title} className="mt-5">
              <h3 className="text-base font-semibold text-pompo-text sm:text-lg">{subsection.title}</h3>
              {subsection.intro ? (
                <p className="mt-2 text-sm leading-relaxed text-pompo-muted sm:text-base">
                  {subsection.intro}
                </p>
              ) : null}
              {subsection.bullets?.length ? (
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-pompo-muted sm:text-base">
                  {subsection.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {subsection.footer ? (
                <p className="mt-2 text-sm leading-relaxed text-pompo-text/80 sm:text-base">
                  {subsection.footer}
                </p>
              ) : null}
            </div>
          ))}

          {section.footer ? (
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-pompo-text/80 sm:text-base">
              {section.footer}
            </p>
          ) : null}

          {section.email ? (
            <p className="mt-3 text-sm sm:text-base">
              <a
                href={`mailto:${section.email}`}
                className="font-medium text-pompo-orange underline-offset-2 hover:underline"
              >
                {section.email}
              </a>
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
