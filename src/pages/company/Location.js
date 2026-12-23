import React from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { MENU_LIST, COMPANY_INFO } from "../../constants/siteData";

const COMPANY_TABS = MENU_LIST[0].subMenus;

const Location = () => {
  return (
    <SubPageLayout
      category="COMPANY"
      title="회사소개"
      subtitle={`${COMPANY_INFO.name}으로 찾아오시는 길을 안내해 드립니다.`}
      tabs={COMPANY_TABS}
    >
      <PageHeader>
        <Label>LOCATION</Label>
        <Heading>오시는길</Heading>
      </PageHeader>

      {/* 지도 영역 (추후 카카오맵 컴포넌트 또는 iframe 삽입) */}
      <MapBox>
        <MapPlaceholder>
          <strong>{COMPANY_INFO.name}</strong>
          <span>{COMPANY_INFO.address}</span>
          <small>카카오맵 API 연동 예정</small>
        </MapPlaceholder>
      </MapBox>

      {/* 상세 정보 테이블 */}
      <InfoTable>
        <InfoRow>
          <InfoLabel>주소</InfoLabel>
          <InfoValue>{COMPANY_INFO.address}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>대표전화</InfoLabel>
          <InfoValue>{COMPANY_INFO.tel}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>FAX</InfoLabel>
          <InfoValue>{COMPANY_INFO.fax}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>대중교통</InfoLabel>
          <InfoValue>
            신분당선·경강선 판교역 하차 후 버스 이용 (약 10분 소요)
          </InfoValue>
        </InfoRow>
      </InfoTable>
    </SubPageLayout>
  );
};

export default Location;

const PageHeader = styled.div`
  margin-bottom: 44px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e2e6ea;
`;

const Label = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 10px;
`;

const Heading = styled.h2`
  font-size: clamp(24px, 2.6vw, 34px);
  font-weight: 800;
  color: #111418;
  letter-spacing: -0.025em;
`;

const MapBox = styled.div`
  width: 100%;
  height: 420px;
  background: #f1f5f9;
  border: 1px solid #e2e6ea;
  margin-bottom: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 280px;
  }
`;

const MapPlaceholder = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;

  strong {
    font-size: 18px;
    color: #111418;
  }

  span {
    font-size: 14px;
    color: #475569;
  }

  small {
    margin-top: 6px;
    font-size: 12px;
    color: #94a3b8;
  }
`;

const InfoTable = styled.div`
  border-top: 2px solid #14171a;
`;

const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 180px 1fr;
  border-bottom: 1px solid #e2e6ea;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const InfoLabel = styled.div`
  padding: 20px 24px;
  background: #f8fafc;
  font-size: 14.5px;
  font-weight: 700;
  color: #111418;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 12px 16px 4px;
    background: transparent;
    font-size: 13px;
    color: #64748b;
  }
`;

const InfoValue = styled.div`
  padding: 20px 24px;
  font-size: 15px;
  color: #334155;
  word-break: keep-all;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 4px 16px 14px;
    font-size: 14px;
  }
`;
