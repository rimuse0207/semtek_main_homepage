import React from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { MENU_LIST, COMPANY_INFO } from "../../constants/siteData";

const COMPANY_TABS = MENU_LIST[0].subMenus;

const CeoGreeting = () => {
  return (
    <SubPageLayout
      category="COMPANY"
      title="회사소개"
      subtitle="창의와 도전정신으로 초정밀 반도체·기계 산업의 미래를 열어갑니다."
      tabs={COMPANY_TABS}
    >
      <PageHeader>
        <Label>CEO GREETING</Label>
        <Heading>CEO 인사말</Heading>
      </PageHeader>

      <ContentGrid>
        <LeadArea>
          <AccentLine />
          <LeadTitle>
            정밀한 기술력과 신뢰를 바탕으로
            <br />
            고객과 함께 성장하는 파트너가 되겠습니다.
          </LeadTitle>
          <SubQuote>
            “타협 없는 품질 기준과 현장 중심의 기술 혁신으로
            <br />
            최상의 제조 솔루션을 제공합니다.”
          </SubQuote>
        </LeadArea>

        <BodyArea>
          <p>
            안녕하십니까. {COMPANY_INFO.name} 홈페이지를 방문해 주신 고객
            여러분께 진심으로 감사드립니다.
          </p>
          <p>
            당사는 반도체 웨이퍼 EDGE 그라인딩 휠을 비롯한 초정밀 공구 분야와,
            각종 소재의 특성에 맞춘 정밀 기계가공 및 설비 모듈 조립 분야에서
            오랜 현장 경험과 기술 노하우를 축적해 왔습니다.
          </p>
          <p>
            급변하는 반도체 및 첨단 장비 산업 환경 속에서 고객사가 요구하는 것은
            단순한 부품 공급이 아닌, 공정의 안정성과 수율을 함께 고민하는 기술
            파트너입니다.
            {COMPANY_INFO.name}은 정확한 가공, 누적공차를 고려한 정밀 조립,
            그리고 철저한 품질 검증과 안전한 납품에 이르기까지 모든 공정에
            책임을 다하고 있습니다.
          </p>
          <p>
            앞으로도 지속적인 설비 고도화와 연구개발을 통해 고객 여러분의 기대에
            부응하고, 신뢰로 보답하는 기업으로 나아가겠습니다.
          </p>

          <SignBlock>
            <span>{COMPANY_INFO.name} 대표이사</span>
          </SignBlock>
        </BodyArea>
      </ContentGrid>
    </SubPageLayout>
  );
};

export default CeoGreeting;

const PageHeader = styled.div`
  margin-bottom: 56px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e2e6ea;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 36px;
  }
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

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 64px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const LeadArea = styled.div``;

const AccentLine = styled.div`
  width: 36px;
  height: 3px;
  background: ${({ theme }) => theme.colors.primary};
  margin-bottom: 24px;
`;

const LeadTitle = styled.h3`
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 700;
  line-height: 1.45;
  color: #111418;
  letter-spacing: -0.02em;
  word-break: keep-all;
  margin-bottom: 24px;
`;

const SubQuote = styled.p`
  font-size: 15px;
  line-height: 1.7;
  color: #64748b;
  padding-left: 16px;
  border-left: 2px solid #e2e6ea;
  word-break: keep-all;
`;

const BodyArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  p {
    font-size: 15.5px;
    line-height: 1.85;
    color: #334155;
    word-break: keep-all;
  }
`;

const SignBlock = styled.div`
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 12px;

  span {
    font-size: 14px;
    color: #64748b;
  }

  strong {
    font-size: 20px;
    font-weight: 700;
    color: #111418;
    letter-spacing: 4px;
  }
`;
