import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useSearchParams,
} from "react-router-dom";
import Chatbot from "../components/Chatbot";
import WhatsAppButton from "../components/WhatsAppButton";
import { SERVICES } from "../data/siteData";
import CompanyPage from "../pages/CompanyPage";
import ContactPage from "../pages/ContactPage";
import CreditsPage from "../pages/CreditsPage";
import HomePage from "../pages/HomePage";
import IndustriesPage from "../pages/IndustriesPage";
import LabsPage from "../pages/LabsPage";
import NotFoundPage from "../pages/NotFoundPage";
import ServiceDetailPage from "../pages/ServiceDetailPage";
import ServicesPage from "../pages/ServicesPage";
import WorkPage from "../pages/WorkPage";

function LegacyServiceRedirect() {
  const [searchParams] = useSearchParams();
  const idx = Number(searchParams.get("id"));
  const target = SERVICES[idx] ? `/services/${SERVICES[idx].slug}` : "/services";
  return <Navigate to={target} replace />;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/labs" element={<LabsPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/credits" element={<CreditsPage />} />

        {/* Legacy Films routes redirected to Our Work */}
        <Route path="/films" element={<Navigate to="/work" replace />} />
        <Route path="/films.html" element={<Navigate to="/work" replace />} />
        <Route path="/rubium-films" element={<Navigate to="/work" replace />} />
        <Route path="/showreel" element={<Navigate to="/work" replace />} />

        {/* Preserved legacy routes & reference HTML redirects */}
        <Route path="/about" element={<Navigate to="/company" replace />} />
        <Route path="/careers" element={<Navigate to="/company" replace />} />
        <Route path="/solutions" element={<Navigate to="/services" replace />} />
        <Route path="/process" element={<Navigate to="/#process" replace />} />
        <Route path="/technology" element={<Navigate to="/services#technology" replace />} />
        <Route path="/get-demo" element={<Navigate to="/contact" replace />} />
        <Route path="/pricing" element={<Navigate to="/contact" replace />} />

        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/services.html" element={<Navigate to="/services" replace />} />
        <Route path="/service" element={<LegacyServiceRedirect />} />
        <Route path="/service.html" element={<LegacyServiceRedirect />} />
        <Route path="/industries.html" element={<Navigate to="/industries" replace />} />
        <Route path="/work.html" element={<Navigate to="/work" replace />} />
        <Route path="/labs.html" element={<Navigate to="/labs" replace />} />
        <Route path="/company.html" element={<Navigate to="/company" replace />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="/credits.html" element={<Navigate to="/credits" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <WhatsAppButton />
      <Chatbot />
    </BrowserRouter>
  );
}

export default AppRoutes;
