import React from "react";
import styled from "styled-components";
import SubPageLayout from "../../components/SubPageLayout";
import { COMPANY_INFO } from "../../constants/siteData";

const TALENT_VALUES = [
  {
    num: "01",
    title: "전문성과 집요함",
    desc: "미크론 단위의 정밀도를 다루는 현장에서 맡은 분야의 전문성을 깊이 있게 쌓아가는 인재",
  },
  {
    num: "02",
    title: "창의적 도전정신",
    desc: "기존 방식에 안주하지 않고 더 나은 공정과 기술 솔루션을 주도적으로 고민하는 인재",
  },
  {
    num: "03",
    title: "신뢰와 협업",
    desc: "동료와 고객의 목소리에 귀 기울이며 투명한 소통으로 함께 성과를 만들어가는 인재",
  },
];

const RECRUIT_STEPS = [
  { step: "STEP 01", title: "서류전형", desc: "이력서 및 경력기술서 검토" },
  { step: "STEP 02", title: "실무면접", desc: "직무 역량 및 기술 이해도 평가" },
  {
    step: "STEP 03",
    title: "임원면접",
    desc: "조직 적합성 및 성장 가능성 확인",
  },
  { step: "STEP 04", title: "최종합격", desc: "처우 협의 및 입사 안내" },
];

const BENEFITS = [
  {
    title: "보상 및 성과",
    desc: "명절 상여금, 경영 성과급, 장기근속 포상 제도 운영",
  },
  {
    title: "근무 환경",
    desc: "주 5일 근무, 중식·석식 지원, 근무복 및 안전장비 일체 지급",
  },
  {
    title: "건강 및 여가",
    desc: "정기 종합건강검진 지원, 경조사비 및 경조휴가 지원",
  },
  {
    title: "역량 개발",
    desc: "직무 관련 자격증 취득 및 외부 전문 교육비 지원",
  },
];

const RecruitPage = () => {
  return (
    <SubPageLayout
      category="CAREERS"
      title="인재채용"
      subtitle={`${COMPANY_INFO.name}과 함께 정밀 기술의 미래를 만들어갈 인재를 기다립니다.`}
    >
      {/* 1. 인재상 */}
      <SectionBlock>
        <PageHeader>
          <Label>RIGHT PEOPLE</Label>
          <Heading>인재상</Heading>
        </PageHeader>

        <ThreeGrid>
          {TALENT_VALUES.map((item) => (
            <ValueCard key={item.num}>
              <Num>{item.num}</Num>
              <CardTitle>{item.title}</CardTitle>
              <CardDesc>{item.desc}</CardDesc>
            </ValueCard>
          ))}
        </ThreeGrid>
      </SectionBlock>

      {/* 2. 채용 절차 */}
      <SectionBlock>
        <PageHeader>
          <Label>RECRUITMENT PROCESS</Label>
          <Heading>채용 절차</Heading>
        </PageHeader>

        <StepGrid>
          {RECRUIT_STEPS.map((item) => (
            <StepCard key={item.step}>
              <StepBadge>{item.step}</StepBadge>
              <StepTitle>{item.title}</StepTitle>
              <StepDesc>{item.desc}</StepDesc>
            </StepCard>
          ))}
        </StepGrid>
      </SectionBlock>

      {/* 3. 복리후생 */}
      <SectionBlock>
        <PageHeader>
          <Label>BENEFITS</Label>
          <Heading>복리후생</Heading>
        </PageHeader>

        <BenefitGrid>
          {BENEFITS.map((item) => (
            <BenefitCard key={item.title}>
              <BenefitTitle>{item.title}</BenefitTitle>
              <BenefitDesc>{item.desc}</BenefitDesc>
            </BenefitCard>
          ))}
        </BenefitGrid>
      </SectionBlock>

      {/* 4. 지원 안내 박스 */}
      <ApplyBanner>
        <div>
          <ApplyTitle>상시채용 및 입사 지원 안내</ApplyTitle>
          <ApplyDesc>
            정밀공구 연구개발, CNC 정밀가공, 설비 조립 및 품질관리 분야의 우수
            인재를 상시 모집하고 있습니다.
          </ApplyDesc>
        </div>
        <ApplyInfo>
          <span>접수 문의 : {COMPANY_INFO.tel}</span>
          <ApplyBtn
            onClick={() =>
              (window.location.href = "mailto:recruit@semtek.co.kr")
            }
          >
            이메일 입사지원 →
          </ApplyBtn>
        </ApplyInfo>
      </ApplyBanner>
    </SubPageLayout>
  );
};

export default RecruitPage;

const SectionBlock = styled.section`
  margin-bottom: 84px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 56px;
  }
`;

const PageHeader = styled.div`
  margin-bottom: 36px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e6ea;
`;

const Label = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 8px;
`;

const Heading = styled.h2`
  font-size: clamp(22px, 2.4vw, 32px);
  font-weight: 800;
  color: #111418;
  letter-spacing: -0.025em;
`;

const ThreeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ValueCard = styled.div`
  padding: 32px 28px;
  background: #ffffff;
  border: 1px solid #e2e6ea;
  border-top: 3px solid #14171a;
`;

const Num = styled.div`
  font-size: 28px;
  font-weight: 300;
  color: #111418;
  margin-bottom: 16px;
`;

const CardTitle = styled.h3`
  font-size: 19px;
  font-weight: 700;
  color: #111418;
  margin-bottom: 10px;
`;

const CardDesc = styled.p`
  font-size: 14.5px;
  line-height: 1.7;
  color: #525c68;
  word-break: keep-all;
`;

const StepGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  padding: 28px 24px;
  background: #f8fafc;
  border: 1px solid #e2e6ea;
`;

const StepBadge = styled.span`
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: ${({ theme }) => theme.colors.primaryDark};
  margin-bottom: 12px;
`;

const StepTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
  color: #111418;
  margin-bottom: 8px;
`;

const StepDesc = styled.p`
  font-size: 13.5px;
  color: #64748b;
  line-height: 1.5;
`;

const BenefitGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled.div`
  padding: 24px 28px;
  border: 1px solid #e2e6ea;
  background: #ffffff;
`;

const BenefitTitle = styled.h4`
  font-size: 16px;
  font-weight: 700;
  color: #111418;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    background: ${({ theme }) => theme.colors.primary};
  }
`;

const BenefitDesc = styled.p`
  font-size: 14px;
  color: #525c68;
  line-height: 1.6;
  word-break: keep-all;
`;

const ApplyBanner = styled.div`
  padding: 40px 44px;
  background: #14171a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 28px 24px;
  }
`;

const ApplyTitle = styled.h3`
  font-size: 21px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const ApplyDesc = styled.p`
  font-size: 14px;
  color: #94a3b8;
  line-height: 1.6;
  word-break: keep-all;
`;

const ApplyInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;

  span {
    font-size: 13px;
    color: #cbd5e1;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    align-items: flex-start;
  }
`;

const ApplyBtn = styled.button`
  padding: 12px 24px;
  background: ${({ theme }) => theme.colors.primary};
  color: #111418;
  font-size: 14px;
  font-weight: 700;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`;
