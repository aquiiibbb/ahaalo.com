import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/header";
import Footer from "./Components/footer";
import Home from "./Pages/home";
import Integration from "./Pages/integration";
import Features from "./Pages/features";
import Services from "./Pages/services";
import Support from "./Pages/support";
import Contact from "./Pages/contact";
import { HelpIndex, HelpArticle } from "./Pages/help";
import ChatLauncher from "./Components/ChatLauncher";

// Scroll to top on every page switch
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/integration" element={<Integration />} />
        <Route path="/features" element={<Features />} />
        <Route path="/services" element={<Services />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<HelpIndex />} />
        <Route path="/help/:slug" element={<HelpArticle />} />
      </Routes>
      <Footer />
      {/* Live chat button - fixed bottom-right on every page */}
      <ChatLauncher />
    </BrowserRouter>
  );
}

export default App;
