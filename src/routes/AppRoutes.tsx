import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import AboutPage from "../pages/AboutPage";
import SpeakersPage from "../pages/SpeakersPage";
import SchedulePage from "../pages/SchedulePage";
import RegistrationPage from "../pages/RegistrationPage";
import HighlightsPage from "../pages/HighlightsPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import TermsOfServicePage from "../pages/TermsOfServicePage";
import CodeOfConductPage from "../pages/CodeOfConductPage";
import ContactPage from "../pages/ContactPage";
import FAQPage from "../pages/FAQPage";
import CallForSpeakersPage from "../pages/CallForSpeakersPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/speakers" element={<SpeakersPage />} />
      <Route path="/call-for-speakers" element={<CallForSpeakersPage />} />
      <Route path="/schedule" element={<SchedulePage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/past-events" element={<HighlightsPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      <Route path="/code-of-conduct" element={<CodeOfConductPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FAQPage />} />
    </Routes>
  );
}
