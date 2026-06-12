import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { CguPage } from '@/pages/CguPage';
import { LandingPage } from '@/pages/LandingPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { SecurityCharterPage } from '@/pages/SecurityCharterPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/cgu" element={<CguPage />} />
        <Route path="/charte-securite" element={<SecurityCharterPage />} />
        <Route path="/politique-confidentialite" element={<PrivacyPolicyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
