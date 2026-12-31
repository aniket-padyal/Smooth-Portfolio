import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CursorFollow from "./scrollEffects/CursorFollow";
import Home from "./pages/Home";
import WhatIBuild from "./pages/WhatIBuild";
import GetInTouch from "./pages/GetInTouch";
import { navLinks } from "./data/constant";

function App() {
  const { pathname } = useLocation();

  // Browser tab title for each page
  useEffect(() => {
    const page = navLinks.find(({ to }) => to === pathname);
    document.title = page && pathname !== "/" ? `${page.label} | aniket.dev` : "aniket.dev";
  }, [pathname]);

  return (
    <>
      <CursorFollow />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-i-build" element={<WhatIBuild />} />
          <Route path="/get-in-touch" element={<GetInTouch />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
