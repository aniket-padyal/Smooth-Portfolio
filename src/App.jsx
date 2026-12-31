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
  const isContactPage = pathname === "/get-in-touch";

  // Browser tab title for each page
  useEffect(() => {
    const page = navLinks.find(({ to }) => to === pathname);
    document.title = page && pathname !== "/" ? `${page.label} | aniket.dev` : "aniket.dev";
  }, [pathname]);

  return (
    // "isolate" keeps the footer, which sits behind the page, above the background
    <div className="isolate bg-bg">
      <CursorFollow />
      <Navbar />
      {/* The page is a cover: at the end it lifts up and shows the footer under it */}
      <main
        className={
          isContactPage
            ? ""
            : "overflow-clip rounded-b-3xl border-b border-line bg-bg shadow-[0_12px_32px_-22px_rgba(28,25,23,0.6)]"
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-i-build" element={<WhatIBuild />} />
          <Route path="/get-in-touch" element={<GetInTouch />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer isSmall={isContactPage} />
    </div>
  );
}

export default App;
