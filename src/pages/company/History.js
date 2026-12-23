import React from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { MENU_LIST } from "../../constants/siteData";

const COMPANY_TABS = MENU_LIST[0].subMenus;

const HISTORY_DATA = [
  {
    year: "2026",
    events: [
      { month: "06", text: "차세대 웨이퍼 EDGE 그라인딩 휠 양산 라인 증설" },
      { month: "02", text: "기업 부설 정밀가공 기술연구소 확대 이전" },
    ],
  },
  {
    year: "2024",
    events: [
      { month: "11", text: "반도체 핵심 장비 모듈 조립 클린룸 구축 완료" },
      { month: "05", text: "5축 정밀 CNC 가공설비 추가 도입" },
    ],
  },
  {
    year: "2022",
    events: [
      {
        month: "09",
        text: "ISO 9001 / ISO 14001 품질·환경경영시스템 인증 획득",
      },
      { month: "03", text: "정밀공구 및 기계가공 사업부 통합 신사옥 확장" },
    ],
  },
  {
    year: "2020",
    events: [
      { month: "04", text: "(주)샘텍 법인 설립 및 반도체 정밀공구 사업 개시" },
    ],
  },
];

const History = () => {
  return (
    <SubPageLayout
      category="COMPANY"
      title="회사소개"
      subtitle="끊임없는 기술 축적과 도전으로 걸어온 발자취입니다."
      tabs={COMPANY_TABS}
    >
      <PageHeader>
        <Label>HISTORY</Label>
        <Heading>회사연혁</Heading>
      </PageHeader>

      <Timeline>
        {HISTORY_DATA.map((group) => (
          <YearRow key={group.year}>
            <YearCol>
              <YearText>{group.year}</YearText>
            </YearCol>

            <EventList>
              {group.events.map((ev, idx) => (
                <EventItem key={idx}>
                  <Month>{ev.month}</Month>
                  <Desc>{ev.text}</Desc>
                </EventItem>
              ))}
            </EventList>
          </YearRow>
        ))}
      </Timeline>
    </SubPageLayout>
  );
};

export default History;

const PageHeader = styled.div`
  margin-bottom: 56px;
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

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
`;

const YearRow = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  padding: 36px 0;
  border-bottom: 1px solid #e2e6ea;

  &:first-child {
    padding-top: 8px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 28px 0;
  }
`;

const YearCol = styled.div`
  position: relative;
`;

const YearText = styled.h3`
  font-size: 32px;
  font-weight: 800;
  color: #111418;
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;
  gap: 12px;

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    background: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 24px;
  }
`;

const EventList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 6px;
`;

const EventItem = styled.li`
  display: flex;
  align-items: baseline;
  gap: 20px;
`;

const Month = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: #64748b;
  min-width: 28px;
  font-variant-numeric: tabular-nums;
`;

const Desc = styled.span`
  font-size: 15.5px;
  line-height: 1.6;
  color: #1e293b;
  word-break: keep-all;
`;
