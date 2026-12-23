import React, { useState, useEffect } from "react";
import styled, { css } from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import { MENU_LIST, COMPANY_INFO } from "../constants/siteData";

const Header = ({ currentSection = 0, onLogoClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isHoverOpen, setIsHoverOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMobileIdx, setOpenMobileIdx] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const isMainPage = location.pathname === "/";

  useEffect(() => {
    if (isMainPage) {
      setIsScrolled(false);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMainPage]);

  const isLightMode = isMainPage
    ? currentSection > 0 || isHoverOpen
    : isScrolled || isHoverOpen;

  const handleLogo = () => {
    if (isMainPage && onLogoClick) {
      onLogoClick();
    } else {
      navigate("/");
    }
    setIsMobileOpen(false);
  };

  const handleMenuClick = (path, name) => {
    setIsHoverOpen(false);
    setIsMobileOpen(false);

    if (path === "/company") {
      navigate("/company/ceo");
      return;
    }

    if (
      path.startsWith("/company/") ||
      path === "/recruit" ||
      path === "/support"
    ) {
      navigate(path);
    } else {
      alert(`'${name}' 페이지(${path})는 추후 구현 예정입니다.`);
    }
  };

  return (
    <HeaderWrapper
      $isLight={isLightMode}
      onMouseLeave={() => setIsHoverOpen(false)}
    >
      <HeaderInner>
        {/* 모바일 햄버거 버튼 */}
        <MobileMenuBtn
          $isLight={isLightMode}
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label="메뉴 열기"
        >
          <span />
          <span />
          <span />
        </MobileMenuBtn>

        {/* 데스크톱 메인 네비게이션 */}
        <Nav onMouseEnter={() => setIsHoverOpen(true)}>
          {MENU_LIST.map((menu) => (
            <NavItem key={menu.title}>
              <NavTitle
                $isLight={isLightMode}
                onClick={() => handleMenuClick(menu.path, menu.title)}
              >
                {menu.title}
              </NavTitle>
            </NavItem>
          ))}
        </Nav>

        {/* 우측 상단 회사 CI */}
        <LogoBox $isLight={isLightMode} onClick={handleLogo}>
          <span>{COMPANY_INFO.engName}</span>
        </LogoBox>
      </HeaderInner>

      {/* 데스크톱 호버 드롭다운 메가메뉴 */}
      <MegaMenu $isOpen={isHoverOpen}>
        <MegaMenuInner>
          <MegaGrid>
            {MENU_LIST.map((menu) => (
              <MegaColumn key={menu.title}>
                {menu.subMenus.map((sub) => (
                  <SubLink
                    key={sub.name}
                    onClick={() => handleMenuClick(sub.path, sub.name)}
                  >
                    {sub.name}
                  </SubLink>
                ))}
              </MegaColumn>
            ))}
          </MegaGrid>
        </MegaMenuInner>
      </MegaMenu>

      {/* 모바일 사이드 드로어 */}
      <MobileDrawer $isOpen={isMobileOpen}>
        {MENU_LIST.map((menu, idx) => (
          <MobileGroup key={menu.title}>
            <MobileTitle
              onClick={() =>
                menu.subMenus.length > 0
                  ? setOpenMobileIdx(openMobileIdx === idx ? null : idx)
                  : handleMenuClick(menu.path, menu.title)
              }
            >
              {menu.title}
              {menu.subMenus.length > 0 && (
                <span>{openMobileIdx === idx ? "−" : "+"}</span>
              )}
            </MobileTitle>
            {openMobileIdx === idx && menu.subMenus.length > 0 && (
              <MobileSubList>
                {menu.subMenus.map((sub) => (
                  <li
                    key={sub.name}
                    onClick={() => handleMenuClick(sub.path, sub.name)}
                  >
                    {sub.name}
                  </li>
                ))}
              </MobileSubList>
            )}
          </MobileGroup>
        ))}
      </MobileDrawer>
    </HeaderWrapper>
  );
};

export default Header;

/* 상단 메뉴(Nav)와 드롭다운(MegaGrid)이 동일한 열 너비를 공유하도록 공통 정의 */
const sharedMenuGrid = css`
  display: grid;
  grid-template-columns: 1fr 1.15fr 1.65fr 1fr 1fr;
  width: 780px;
  max-width: calc(100% - 160px);
`;

const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: ${({ $isLight }) =>
    $isLight ? "rgba(255, 255, 255, 0.96)" : "transparent"};
  backdrop-filter: ${({ $isLight }) => ($isLight ? "blur(10px)" : "none")};
  border-bottom: 1px solid
    ${({ $isLight }) => ($isLight ? "#E2E8F0" : "rgba(255, 255, 255, 0.15)")};
  transition:
    background 0.3s ease,
    border-color 0.3s ease;
`;

const HeaderInner = styled.div`
  max-width: 1320px;
  height: 80px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 64px;
    padding: 0 20px;
  }
`;

const Nav = styled.nav`
  ${sharedMenuGrid}
  height: 100%;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const NavItem = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const NavTitle = styled.button`
  font-size: 15.5px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $isLight, theme }) =>
    $isLight ? theme.colors.navy : theme.colors.white};
  position: relative;
  padding: 8px 4px;
  transition: color 0.25s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.primary};
    transition: width 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    &::after {
      width: 100%;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 14px;
  }
`;

const LogoBox = styled.button`
  flex-shrink: 0;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: ${({ $isLight, theme }) =>
    $isLight ? theme.colors.navy : theme.colors.white};
  transition: color 0.3s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 17px;
  }
`;

const LogoMark = styled.span`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    #0284c7
  );
  display: inline-block;
`;

const MegaMenu = styled.div`
  position: absolute;
  top: 80px;
  left: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.98);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.08);
  overflow: hidden;
  max-height: ${({ $isOpen }) => ($isOpen ? "240px" : "0")};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  transition:
    max-height 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.25s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const MegaMenuInner = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 24px 32px 32px;
`;

const MegaGrid = styled.div`
  ${sharedMenuGrid}
`;

const MegaColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const SubLink = styled.button`
  text-align: center;
  white-space: nowrap;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textLight};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 4px;

  span {
    width: 24px;
    height: 2px;
    background: ${({ $isLight, theme }) =>
      $isLight ? theme.colors.navy : theme.colors.white};
    transition: background 0.3s ease;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: flex;
  }
`;

const MobileDrawer = styled.div`
  display: none;
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: block;
    position: fixed;
    top: 64px;
    left: 0;
    width: 100%;
    max-height: ${({ $isOpen }) => ($isOpen ? "calc(100vh - 64px)" : "0")};
    overflow-y: auto;
    background: #ffffff;
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
    transition: max-height 0.35s ease;
  }
`;

const MobileGroup = styled.div`
  border-bottom: 1px solid #f1f5f9;
`;

const MobileTitle = styled.button`
  width: 100%;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navy};
`;

const MobileSubList = styled.ul`
  background: #f8fafc;
  padding: 8px 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  li {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.textLight};
    cursor: pointer;
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;
