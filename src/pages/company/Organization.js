import React from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { MENU_LIST } from "../../constants/siteData";

const COMPANY_TABS = MENU_LIST[0].subMenus;

const DEPARTMENTS = [
  {
    name: "경영지원본부",
    teams: ["경영기획팀", "인사·총무팀", "재무·회계팀"],
  },
  {
    name: "정밀공구사업부",
    teams: ["휠 연구개발팀", "공구 생산팀", "기술영업팀"],
  },
  {
    name: "기계가공·조립사업부",
    teams: ["설계·CAM팀", "정밀가공팀", "모듈조립팀"],
  },
  {
    name: "품질경영본부",
    teams: ["품질보증(QA)팀", "정밀측정·검사팀", "CS 지원팀"],
  },
];

const Organization = () => {
  return (
    <SubPageLayout
      category="COMPANY"
      title="회사소개"
      subtitle="전문 역량을 갖춘 각 본부가 유기적으로 협업하여 최상의 품질을 만듭니다."
      tabs={COMPANY_TABS}
    >
      <PageHeader>
        <Label>ORGANIZATION</Label>
        <Heading>조직도</Heading>
      </PageHeader>

      <ChartWrapper>
        <CeoBox>대표이사</CeoBox>
        <VerticalStem />
        <HorizontalBridge />

        <DeptGrid>
          {DEPARTMENTS.map((dept) => (
            <DeptCol key={dept.name}>
              <DeptHeader>{dept.name}</DeptHeader>
              <TeamList>
                {dept.teams.map((team) => (
                  <TeamItem key={team}>{team}</TeamItem>
                ))}
              </TeamList>
            </DeptCol>
          ))}
        </DeptGrid>
      </ChartWrapper>
    </SubPageLayout>
  );
};

export default Organization;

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

const ChartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CeoBox = styled.div`
  width: 220px;
  padding: 20px 0;
  background: #14171a;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  border-bottom: 3px solid ${({ theme }) => theme.colors.primary};
`;

const VerticalStem = styled.div`
  width: 1px;
  height: 36px;
  background: #cbd5e1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 24px;
  }
`;

const HorizontalBridge = styled.div`
  width: 75%;
  height: 1px;
  background: #cbd5e1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const DeptGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const DeptCol = styled.div`
  position: relative;
  padding-top: 28px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    width: 1px;
    height: 28px;
    background: #cbd5e1;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-top: 0;
    &::before {
      display: none;
    }
  }
`;

const DeptHeader = styled.div`
  padding: 16px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-top: 2px solid #14171a;
  font-size: 16px;
  font-weight: 700;
  color: #111418;
  text-align: center;
  margin-bottom: 12px;
`;

const TeamList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TeamItem = styled.li`
  padding: 13px 16px;
  background: #ffffff;
  border: 1px solid #e2e6ea;
  font-size: 14px;
  color: #475569;
  text-align: center;
`;
