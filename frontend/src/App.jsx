import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Navbar from "./components/Navigation/Navbar";
import Footer from "./components/Footer";
import ShopThrone from "./components/Projects/ShopThrone/ShopThrone";
import Home from "./components/Home/Home";
import Skills from "./components/Home/Skills";
import Experience from "./components/Experience/Experience";
import Project from "./components/Projects/Project";
import Eve from "./components/Projects/Eve/Eve";
import About from "./components/About/About";
import NotFound from "./components/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="texture"></div>

      <ScrollToTop />
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <Skills />
                <Experience />
                <Project />
              </>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/projects/eve" element={<Eve />} />
          <Route
            path="/projects/ShopThrone"
            element={<ShopThrone />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <SpeedInsights />
    </div>
  );
}