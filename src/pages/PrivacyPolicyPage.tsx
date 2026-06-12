import { LegalDocumentBody } from '@/components/legal/LegalDocumentBody';
import { LegalPageLayout } from '@/components/legal/LegalPageLayout';
import {
  PRIVACY_POLICY_SECTIONS,
  PRIVACY_POLICY_SUBTITLE,
  PRIVACY_POLICY_VERSION,
} from '@/constants/privacyPolicy';

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Politique de Confidentialité Pompo"
      version={PRIVACY_POLICY_VERSION}
      subtitle={PRIVACY_POLICY_SUBTITLE}
    >
      <LegalDocumentBody sections={PRIVACY_POLICY_SECTIONS} />
    </LegalPageLayout>
  );
}
