import { Navigate, Route, Routes } from "react-router";
import AboutUsPage from "../pages/AboutUsPage.jsx";
import AchievementsPage from "../pages/AchievementsPage.jsx";
import AwardsPage from "../pages/AwardsPage.jsx";
import CertificatesPage from "../pages/CertificatesPage.jsx";
import CommercialInstitutionalPage from "../pages/CommercialInstitutionalPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";
import CareersPage from "../pages/CareersPage.jsx";
import DeveloperPage from "../pages/DeveloperPage.jsx";
import IndustrialConstructionPage from "../pages/IndustrialConstructionPage.jsx";
import UnavailablePage from "../pages/UnavailablePage.jsx";
import EquippedPage from "../pages/EquippedPage.jsx";
import HomePage from "../pages/HomePage.jsx";
import ManagementPage from "../pages/ManagementPage.jsx";
import OrganizationChartPage from "../pages/OrganizationChartPage.jsx";
import OurClientsPage from "../pages/OurClientsPage.jsx";
import ProjectDetailsPage from "../pages/ProjectDetailsPage.jsx";
import QualityAssurancePage from "../pages/QualityAssurancePage.jsx";
import ResidentialPage from "../pages/ResidentialPage.jsx";
import TechnologyPage from "../pages/TechnologyPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/management" element={<ManagementPage />} />
      <Route path="/organization-chart" element={<OrganizationChartPage />} />
      <Route path="/equipped" element={<EquippedPage />} />
      <Route path="/about-us" element={<AboutUsPage />} />
      <Route path="/achievements" element={<AchievementsPage />} />
      <Route path="/awards" element={<AwardsPage />} />
      <Route path="/certificates" element={<CertificatesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/our-clients" element={<OurClientsPage />} />
      <Route path="/commercial-institutional" element={<CommercialInstitutionalPage />} />
      <Route path="/developer" element={<DeveloperPage />} />
      <Route path="/industrial-construction" element={<IndustrialConstructionPage />} />
      <Route path="/residential" element={<ResidentialPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
      <Route path="/not-implemented/*" element={<UnavailablePage />} />
      <Route path="/technology" element={<TechnologyPage />} />
      <Route path="/quality-assurance" element={<QualityAssurancePage />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
