import React from "react";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

/**
 * @param {string} category - 상단 영문 카테고리 (예: COMPANY)
 * @param {string} title - 배너 중앙 메인 타이틀 (예: 회사소개)
 * @param {string} subtitle - 배너 중앙 보조 문구
 * @param {string} bannerImage - 상단 배너 이미지 경로
 * @param {Array} tabs - 하위 탭 메뉴 리스트 [{ name, path }]
 */
const SubPageLayout = ({
  category,
  title,
  subtitle,
  bannerImage = "/images/sky.jpg",
  tabs = [],
  children,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Wrapper>
      <Header />

      {/* 상단 비주얼 배너 */}
      <Banner $image={bannerImage}>
        <BannerOverlay />
        <BannerContent>
          <Category>{category}</Category>
          <Title>{title}</Title>
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
        </BannerContent>
      </Banner>

      {/* 서브 네비게이션 탭 */}
      {tabs.length > 0 && (
        <TabBar>
          <TabInner>
            {tabs.map((tab) => {
              const isActive = location.pathname === tab.path;
              return (
                <TabButton
                  key={tab.path}
                  $isActive={isActive}
                  onClick={() => navigate(tab.path)}
                >
                  {tab.name}
                </TabButton>
              );
            })}
          </TabInner>
        </TabBar>
      )}

      {/* 페이지 본문 */}
      <MainContent>{children}</MainContent>

      <Footer />
    </Wrapper>
  );
};

export default SubPageLayout;

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #ffffff;
`;

const Banner = styled.section`
  position: relative;
  width: 100%;
  height: 360px;
  background-image: url(${({ $image }) => $image});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 80px; /* 고정 헤더 높이만큼 보정 */

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 260px;
    padding-top: 64px;
  }
`;

const BannerOverlay = styled.div`
  position: absolute;
  inset: 0;
  /* 하늘과 구름의 청량함을 살리면서 흰색 글자 가독성을 확보하는 은은한 딥블루 틴트 */
  background: linear-gradient(
    to bottom,
    rgba(14, 28, 48, 0.42) 0%,
    rgba(14, 28, 48, 0.32) 55%,
    rgba(14, 28, 48, 0.48) 100%
  );
`;

const BannerContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: #ffffff;
  padding: 0 20px;
`;

const Category = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 3px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 12px;
`;

const Title = styled.h1`
  font-size: clamp(28px, 3.6vw, 44px);
  font-weight: 800;
  letter-spacing: -0.025em;
  margin-bottom: 12px;
  text-shadow: 0 2px 16px rgba(10, 20, 36, 0.3);
`;

const Subtitle = styled.p`
  font-size: clamp(14px, 1.2vw, 16px);
  color: rgba(255, 255, 255, 0.9);
  font-weight: 400;
  word-break: keep-all;
  text-shadow: 0 1px 10px rgba(10, 20, 36, 0.25);
`;

const TabBar = styled.nav`
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid #e2e6ea;
  position: sticky;
  top: 80px;
  z-index: 100;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    top: 64px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const TabInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    justify-content: flex-start;
    padding: 0 12px;
  }
`;

const TabButton = styled.button`
  position: relative;
  padding: 18px 32px;
  font-size: 15px;
  font-weight: ${({ $isActive }) => ($isActive ? "700" : "500")};
  color: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.navy : theme.colors.textLight};
  white-space: nowrap;
  transition: color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${({ theme }) => theme.colors.primary};
    transform: scaleX(${({ $isActive }) => ($isActive ? 1 : 0)});
    transition: transform 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.navy};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 14px 18px;
    font-size: 14px;
  }
`;

const MainContent = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 32px 110px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 48px 20px 72px;
  }
`;
