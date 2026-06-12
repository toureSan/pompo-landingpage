export type LegalSubsection = {
  title: string;
  intro?: string;
  bullets?: string[];
  footer?: string;
};

export type LegalSection = {
  id: string;
  title: string;
  intro?: string;
  bullets?: string[];
  subsections?: LegalSubsection[];
  footer?: string;
  email?: string;
};
