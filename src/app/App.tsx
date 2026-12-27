import { BrowserRouter, Route, Routes } from "react-router";
import { AboutPage } from "../features/about/pages/AboutPage";
import {
  AltairUnmannedTechnologiesPage,
  CompaniesPage,
  OblivionTechnologiesPage,
} from "../features/companies/pages/CompaniesPages";
import { ContactPage } from "../features/contact/pages/ContactPage";
import { CareersPage } from "../features/careers/pages/CareersPage";
import { HomePage } from "../features/home/pages/HomePage";
import { NotFoundPage } from "../features/not-found/pages/NotFoundPage";
import { PrivacyPolicyPage } from "../features/legal/pages/PrivacyPolicyPage";
import { TermsOfUsePage } from "../features/legal/pages/TermsOfUsePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route
          path="/companies/oblivion-technologies"
          element={<OblivionTechnologiesPage />}
        />
        <Route
          path="/companies/altair-unmanned-technologies"
          element={<AltairUnmannedTechnologiesPage />}
        />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-use" element={<TermsOfUsePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
