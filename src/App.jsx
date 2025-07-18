import React, { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";
import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";
import ScrollToTopHelper from "./components/ScrollToTop";
import CommentRoundedIcon from '@mui/icons-material/CommentRounded';
import ScrollToHash from "./components/ScrollToHash";
import CallIcon from '@mui/icons-material/Call';

// Lazy-loaded core pages
const Home = lazy(() => import("./pages/Home"));
const AgencySolutions = lazy(() => import("./pages/AgencySolutions"));
const RoleSolutions = lazy(() => import("./pages/RoleSolutions"));
const Products = lazy(() => import("./pages/Products"));
const Resources = lazy(() => import("./pages/Resources"));
const Company = lazy(() => import("./pages/Company"));
const Pricing = lazy(() => import("./pages/Pricing"));
const GainControl = lazy(() => import("./pages/GainControl"));
const PayerSolutions = lazy(() => import("./pages/PayerSolutions"));
const Demo = lazy(() => import("./pages/Demo"));
const AdminApp = lazy(() => import("./pages/AdminApp"));
const Billing = lazy(() => import("./pages/Billing"));
const BusinessIntelligence = lazy(() => import("./pages/BusinessIntelligence"));
const CaregiverApp = lazy(() => import("./pages/CaregiverApp"));
const CaregiverSurvey = lazy(() => import("./pages/CaregiverSurvey"));
const Chart = lazy(() => import("./pages/Chart"));
const ClientFamily = lazy(() => import("./pages/ClientFamily"));
const CustomForms = lazy(() => import("./pages/CustomForms"));
const CustomReporting = lazy(() => import("./pages/CustomReporting"));
const Evv = lazy(() => import("./pages/Evv"));
const Hospitalization = lazy(() => import("./pages/Hospitalization"));
const Marketing = lazy(() => import("./pages/Marketing"));
const Medical = lazy(() => import("./pages/Medical"));
const Payment = lazy(() => import("./pages/Payment"));
const Scheduling = lazy(() => import("./pages/Scheduling"));
const Visits = lazy(() => import("./pages/Visits"));
const Features = lazy(() => import("./pages/Features"));
const SchedulingDetails = lazy(() => import("./pages/SchedulingDetails"));
const CaregiverDetails = lazy(() => import("./pages/CaregiverDetails"));
const CaregiverSatifactionDetails = lazy(() => import("./pages/CaregiverSatifactionDetails"));
const CaregiverComplianceDetails = lazy(() => import("./pages/CaregiverComplianceDetails"));
const OurApproachDetails = lazy(() => import("./pages/OurApproachDetails"));
const WebinersComp = lazy(() => import("./components/WebinersComp"));
const WebinersRegistration = lazy(() => import("./components/WebinersRegistrations"));
const CustomerSupport= lazy(() => import("./pages/CustomerSupport"));
const Licensing = lazy(() => import("./pages/Licensing"));
const TechSupport = lazy(() => import("./pages/TechSupport"));
const Software = lazy(() => import("./pages/Software"));
const PressReleases = lazy(() => import("./pages/PressReleases"));
const Blogs = lazy(() => import("./pages/Blogs"));
const Career = lazy(() => import("./pages/Career"));
const Contact = lazy(() => import("./pages/Contact"));
const Upbar = lazy(() => import("./components/Upbar"));
const Footer = lazy(() => import("./components/Footer"));


const SupportFloatingButton = () => {
    return (
        <div className="fixed rotate-90 top-1/2 -right-21 transform -translate-y-1/2 z-50">
            <a
                href="tel:+18001234567"
                className="flex items-center space-x-2 bg-green-600 hover:bg-white hover:text-black text-white font-semibold py-2 px-4 rounded-sm shadow-lg transition duration-300">
                <CallIcon />
                <span className="hidden md:inline">+1 (800) 123-4567</span>
            </a>
        </div>
    );
};


// Spinner fallback
const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-[99999]">
    <div className="w-12 h-12 border-6 border-blue-500 border-t-transparent rounded-full animate-spin" />
  </div>
);



function App() {
  const [showUpbar, setShowUpbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowUpbar(false);
      } else {
        setShowUpbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <PrimeReactProvider>
      <Router>
        <Suspense fallback={<Spinner />}>
          <ScrollToHash />
          <Upbar visible={showUpbar} />
          <SupportFloatingButton />
          <Routes>
            {/* Main routes */}
            <Route path="/" element={<Home />} />
            <Route path="/solutions/agency" element={<AgencySolutions />} />
            <Route path="/solutions/role" element={<RoleSolutions />} />
            <Route path="/solutions/payer" element={<PayerSolutions />} />
            <Route path="/products" element={<Products />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/company" element={<Company />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/control" element={<GainControl />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/features" element={<Features />} />
            {/**Categorized Routes */}
            <Route path="/admin-app" element={<AdminApp />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/business-intelligence" element={<BusinessIntelligence />} />
            <Route path="/caregiver-app" element={<CaregiverApp />} />
            <Route path="/caregiver-survey" element={<CaregiverSurvey />} />
            <Route path="/chart" element={<Chart />} />
            <Route path="/client-family" element={<ClientFamily />} />
            <Route path="/custom-forms" element={<CustomForms />} />
            <Route path="/custom-reporting" element={<CustomReporting />} />
            <Route path="/evv" element={<Evv />} />
            <Route path="/hospitalization" element={<Hospitalization />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/medical" element={<Medical />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/scheduling" element={<Scheduling />} />
            <Route path="/visits" element={<Visits />} />
            <Route path="/scheduling-details" element={<SchedulingDetails />} />
            <Route path="/caregiver-details" element={<CaregiverDetails />} />
            <Route path="/caregiver-satifaction" element={<CaregiverSatifactionDetails />} />
            <Route path="/caregiver-compliance" element={<CaregiverComplianceDetails />} />
            <Route path="/our-approach" element={<OurApproachDetails />} />
            <Route path="/blogs/:id?" element={<Blogs />} />
            <Route path="/webiners/" element={<WebinersComp />} />
            <Route path="/webiners/registration" element={<WebinersRegistration />} />
            <Route path="/customer-support" element={<CustomerSupport />} />
            <Route path="/customer-support/licensing" element={<Licensing />} />
            <Route path="/customer-support/tech" element={<TechSupport />} />
            <Route path="/customer-support/Software-release" element={<Software />} />
            <Route path="/press-release" element={<PressReleases />} />
            <Route path="/careers" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </Suspense>
      </Router>
    </PrimeReactProvider>
  );
}

export default App;
