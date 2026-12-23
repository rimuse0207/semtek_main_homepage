import React, { useRef, useEffect } from "react";
import styled from "styled-components";
import { useFullPageScroll } from "../hooks/useFullPageScroll";

import Header from "../components/Header";
import SideNav from "../components/SideNav";
import HeroSection from "../components/HeroSection";
import VisionSection from "../components/VisionSection";
import ProductSection from "../components/ProductSection";
import Footer from "../components/Footer";

const MainPage = () => {
  const footerRef = useRef(null);
  const { currentSection, moveToSection, translateY } = useFullPageScroll(
    3,
    footerRef,
  );

  // 메인 페이지에서만 body 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <Header
        currentSection={currentSection}
        onLogoClick={() => moveToSection(0)}
      />

      <SideNav currentSection={currentSection} onSelect={moveToSection} />

      <Viewport>
        <FullPageTrack $translateY={translateY}>
          <HeroSection onScrollDown={() => moveToSection(1)} />
          <VisionSection isActive={currentSection === 1} />
          <ProductSection isActive={currentSection >= 2} />
          <Footer ref={footerRef} />
        </FullPageTrack>
      </Viewport>
    </>
  );
};

export default MainPage;

const Viewport = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
`;

const FullPageTrack = styled.main`
  width: 100%;
  transform: translateY(${({ $translateY }) => $translateY});
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
`;
