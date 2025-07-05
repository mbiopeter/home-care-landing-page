import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, useParams } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";
import Home from "./pages/Home";
import Upbar from "./components/Upbar";
import Footer from "./components/Footer";
import ArrowUpwardOutlinedIcon from '@mui/icons-material/ArrowUpwardOutlined';

const Scroller = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="-skew-x-12 hidden fixed z-10000 bottom-20 right-27" >
      <div onClick={handleScrollToTop} className='w-15 border-4 border-[#dc3545] h-15  bg-[#180c55] flex text-white items-center justify-center cursor-pointer'>
        <ArrowUpwardOutlinedIcon className="skew-x-12"/>
      </div>
    </div>
  );
};


function App() {
  return (
    <PrimeReactProvider>
      <Router>

        <Upbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
        <Scroller />
      </Router>
    </PrimeReactProvider>
  );
}

export default App;
