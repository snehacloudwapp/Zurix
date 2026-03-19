

import './App.css';
import "./responsive.css"

import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './layoutParts/header/Header';
import Footer from './layoutParts/footer/Footer';

import HomePage from './pages/homePage/HomePage';
import ContactPage from './pages/contactPage/Contact';
import TermsConditions from './pages/termsConditions/TermsConditions';
import QrCodes from './pages/qrCodes/QrCodes';
import CustomDomains from './pages/customDomains/CustomDomains';
import LandingPage from './pages/landingPage/LandingPage';
import AnalyticsProduct from './pages/analyticsProduct/AnalyticsProduct';
import Ecommerce from './pages/ecommerce/Ecommerce';
import AgentsAggregation from './pages/agentsAggregation/AgentsAggregation';
import Financial from './pages/financial/Financial';
import PrivacyPolicy from './pages/privacyPolicy/PrivacyPolicy';
import Career from './pages/career/Career';
import About from './pages/about/About';

import ProtectedRoute from './routes/ProtectedRoute';
import ScrollToTop from './component/ScrollToTop';
import Login from './pages/auth/login/Login';
import SignUp from './pages/auth/signUp/SignUp';

import AuthLayout from './layout/AuthLayout';
import AppLayout from './layout/AppLayout';
import DashboardLayout from './layout/DashboardLayout';
import DashBoard from './pages/userPanel/dashBoard/DashBoard';
import DashboardUrlShortner from './pages/userPanel/dashboard-url/DashboardUrlShortner';
import DashboardQr from './pages/userPanel/dashboard-qr/DashboardQr';
import DashboardAnalytics from './pages/userPanel/dashboard-analytics/DashboardAnalytics';
import DashboardLandingPage from './pages/userPanel/dashboard-pages/DashboardLandingPage';
import DashboardCustomDomains from './pages/userPanel/dashboard-domains/DashboardCustomDomains';
import Settings from './pages/userPanel/settings/Settings';
import Onboarding from './pages/onboarding/Onboarding';

function App() {

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="LogInPage" element={<Login />} />
          <Route path="SignUp" element={<SignUp />} />
          <Route path="onboarding" element={<Onboarding />} />
        </Route>

        {/* Public Website */}
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="contactPage" element={<ContactPage />} />
          <Route path="qrCodes" element={<QrCodes />} />
          <Route path="customDomains" element={<CustomDomains />} />
          <Route path="analyticsProduct" element={<AnalyticsProduct />} />
          <Route path="ecommerce" element={<Ecommerce />} />
          <Route path="agentsAggregation" element={<AgentsAggregation />} />
          <Route path="financial" element={<Financial />} />
          <Route path="career" element={<Career />} />
          <Route path="about" element={<About />} />
          <Route path="termsConditions" element={<TermsConditions />} />
          <Route path="landingPage" element={<LandingPage />} />
          <Route path="privacyPolicy" element={<PrivacyPolicy />} />

        </Route>

        {/* Protected Dashboard */}
        <Route element={<ProtectedRoute />}>  
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<DashBoard />} />
            <Route path="dashboardurlshortner" element={<DashboardUrlShortner />} />
            <Route path="dashboardqr" element={<DashboardQr />} />
            <Route path="dashboardcustomdomains" element={<DashboardCustomDomains />} />
            <Route path="dashboardlandingpage" element={<DashboardLandingPage />} />
            <Route path="dashboardanalytics" element={<DashboardAnalytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>


    </>
  );
}

export default App;
