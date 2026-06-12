import { LegalDocumentBody } from '@/components/legal/LegalDocumentBody';
import { LegalPageLayout } from '@/components/legal/LegalPageLayout';
import { SECURITY_CHARTER_SECTIONS, SECURITY_CHARTER_VERSION } from '@/constants/securityCharter';

export function SecurityCharterPage() {
  return (
    <LegalPageLayout
      title="Charte de Sécurité des Familles et des Enfants Pompo"
      version={SECURITY_CHARTER_VERSION}
    >
      <LegalDocumentBody sections={SECURITY_CHARTER_SECTIONS} />
    </LegalPageLayout>
  );
}
