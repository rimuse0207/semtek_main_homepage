import React, { forwardRef } from "react";
import styled from "styled-components";
import { COMPANY_INFO } from "../constants/siteData";

const Footer = forwardRef((props, ref) => {
  const handleFamilySiteChange = (e) => {
    const url = e.target.value;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      e.target.value = "";
    }
  };

  return (
    <FooterWrapper ref={ref}>
      <Container>
        <TopArea>
          <CompanyBlock>
            <CompanyName>{COMPANY_INFO.name}</CompanyName>
            <InfoList>
              <span>본 사 : {COMPANY_INFO.address}</span>
              <span>아산지점 : {COMPANY_INFO.address}</span>
              <span>대표전화 : {COMPANY_INFO.tel}</span>
              <span>FAX : {COMPANY_INFO.fax}</span>
            </InfoList>
          </CompanyBlock>

          <FamilySiteSelect onChange={handleFamilySiteChange} defaultValue="">
            <option value="" disabled>
              Family Site
            </option>
            {COMPANY_INFO.familySites.map((site) => (
              <option key={site.name} value={site.url}>
                {site.name}
              </option>
            ))}
          </FamilySiteSelect>
        </TopArea>

        <Divider />

        <BottomArea>
          <Copyright>{COMPANY_INFO.copyright}</Copyright>
        </BottomArea>
      </Container>
    </FooterWrapper>
  );
});

export default Footer;

const FooterWrapper = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.colors.navy};
  color: rgba(255, 255, 255, 0.75);
  padding: 48px 0 36px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 32px 0 28px;
  }
`;

const Container = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 20px;
  }
`;

const TopArea = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  flex-wrap: wrap;
`;

const CompanyBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CompanyName = styled.h4`
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
`;

const InfoList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  font-size: 14px;
  line-height: 1.6;
  color: #94a3b8;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
  }
`;

const FamilySiteSelect = styled.select`
  min-width: 210px;
  height: 44px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus,
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #1e293b;
  margin: 28px 0 20px;
`;

const BottomArea = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Copyright = styled.p`
  font-size: 13px;
  color: #64748b;
`;
