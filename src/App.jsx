import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Background from "./components/Background";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import CursorGlow from "./components/CursorGlow";

function App() {
  const [theme, setTheme] = useState("dark");
  const location = useLocation();

  return (
    <div className={theme} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Background />
      {/* <CursorGlow/> */}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home theme={theme} setTheme={setTheme} /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About theme={theme} setTheme={setTheme} /></PageTransition>} />
          <Route path="/skills" element={<PageTransition><Skills theme={theme} setTheme={setTheme} /></PageTransition>} />
          <Route path="/projects" element={<PageTransition><Projects theme={theme} setTheme={setTheme} /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact theme={theme} setTheme={setTheme} /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
