// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Contact from './pages/Contact';
import ServicesPage from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Placeholder Pages
const PlaceholderPage = ({ title }) => (
  <div className="py-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
    <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-4">{title}</h1>
    <p className="text-[var(--color-text-muted)]">This page is under construction.</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/link-insertions" element={<ServicesPage />} />
          <Route path="services/saas-backlinks" element={<ServicesPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="blog" element={<PlaceholderPage title="Blog" />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="*" element={<PlaceholderPage title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}