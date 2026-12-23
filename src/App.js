import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { theme } from "./styles/theme";
import GlobalStyle from "./styles/GlobalStyle";
import ScrollToTop from "./components/ScrollToTop";

import MainPage from "./pages/MainPage";
import CeoGreeting from "./pages/company/CeoGreeting";
import History from "./pages/company/History";
import Organization from "./pages/company/Organization";
import Location from "./pages/company/Location";
import RecruitPage from "./pages/recruit/RecruitPage";
import SupportPage from "./pages/support/SupportPage";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MainPage />} />

          {/* 회사소개 */}
          <Route
            path="/company"
            element={<Navigate to="/company/ceo" replace />}
          />
          <Route path="/company/ceo" element={<CeoGreeting />} />
          <Route path="/company/history" element={<History />} />
          <Route path="/company/organization" element={<Organization />} />
          <Route path="/company/location" element={<Location />} />

          {/* 인재채용 & 고객지원 */}
          <Route path="/recruit" element={<RecruitPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
