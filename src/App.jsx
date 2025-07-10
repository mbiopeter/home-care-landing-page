import React, { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";
import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";
import ScrollToTopHelper from "./components/ScrollToTop";

// Lazy-loaded components
const Home = lazy(() => import("./pages/Home"));
const AgencySolutions = lazy(() => import("./pages/AgencySolutions"));
const RoleSolutions = lazy(() => import("./pages/RoleSolutions"));
const Products = lazy(() => import("./pages/Products"));
const Resources = lazy(() => import("./pages/Resources"));
const Company = lazy(() => import("./pages/Company"));
const Pricing = lazy(() => import("./pages/pricing"));
const Upbar = lazy(() => import("./components/Upbar"));
const Footer = lazy(() => import("./components/Footer"));

// Spinner component
const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-[99999]">
    <div className="w-12 h-12 border-6 border-blue-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

// Scroll-to-top button
const Scroller = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="-skew-x-12 hidden fixed z-10000 bottom-20 right-27">
      <div
        onClick={handleScrollToTop}
        className="w-15 border-4 border-[#dc3545] h-15 bg-[#180c55] flex text-white items-center justify-center cursor-pointer"
      >
        <ArrowUpwardOutlinedIcon className="skew-x-12" />
      </div>
    </div>
  );
};

function App() {
  const [showUpbar, setShowUpbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide/show Upbar based on scroll direction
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
          <ScrollToTopHelper />
          <Upbar visible={showUpbar} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions/agency" element={<AgencySolutions />} />
            <Route path="/solutions/role" element={<RoleSolutions />} />
            <Route path="/products" element={<Products />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/company" element={<Company />} />
            <Route path="/pricing" element={<Pricing />} />
          </Routes>
          <Footer />
          <Scroller />
        </Suspense>
      </Router>
    </PrimeReactProvider>
  );
}

export default App;
