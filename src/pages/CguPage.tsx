import { LegalDocumentBody } from '@/components/legal/LegalDocumentBody';
import { LegalPageLayout } from '@/components/legal/LegalPageLayout';
import { CGU_SECTIONS, CGU_VERSION } from '@/constants/cgu';

export function CguPage() {
  return (
    <LegalPageLayout title="Conditions Générales d'Utilisation de Pompo" version={CGU_VERSION}>
      <LegalDocumentBody sections={CGU_SECTIONS} />
    </LegalPageLayout>
  );
}
