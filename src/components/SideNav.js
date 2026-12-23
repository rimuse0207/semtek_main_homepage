import React from "react";
import styled from "styled-components";

const SECTIONS = [
  { id: 0, label: "MAIN" },
  { id: 1, label: "VISION" },
  { id: 2, label: "PRODUCTS" },
  { id: 3, label: "INFO" },
];

const SideNav = ({ currentSection, onSelect }) => {
  const isDarkBg = currentSection === 0;

  return (
    <SideNavWrapper aria-label="페이지 섹션 이동">
      {SECTIONS.map((sec) => {
        const isActive = currentSection === sec.id;
        return (
          <NavButton
            key={sec.id}
            $isActive={isActive}
            onClick={() => onSelect(sec.id)}
          >
            <Label $isActive={isActive} $isDarkBg={isDarkBg}>
              {sec.label}
            </Label>
            <Bar $isActive={isActive} $isDarkBg={isDarkBg} />
          </NavButton>
        );
      })}
    </SideNavWrapper>
  );
};

export default SideNav;

const SideNavWrapper = styled.aside`
  position: fixed;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 900;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    right: 12px;
    gap: 12px;
  }
`;

const NavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 4px 0;

  &:hover span {
    opacity: 1;
  }
`;

const Label = styled.span`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.2px;
  color: ${({ $isActive, $isDarkBg, theme }) =>
    $isDarkBg
      ? $isActive
        ? "#FFFFFF"
        : "rgba(255, 255, 255, 0.55)"
      : $isActive
        ? theme.colors.navy
        : theme.colors.muted};
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transition:
    opacity 0.25s ease,
    color 0.25s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const Bar = styled.div`
  width: ${({ $isActive }) => ($isActive ? "28px" : "12px")};
  height: 2px;
  background: ${({ $isActive, $isDarkBg, theme }) =>
    $isActive
      ? theme.colors.primary
      : $isDarkBg
        ? "rgba(255, 255, 255, 0.4)"
        : "#CBD5E1"};
  transition:
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.3s ease;
`;
