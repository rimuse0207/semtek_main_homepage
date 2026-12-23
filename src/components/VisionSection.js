import React from "react";
import styled from "styled-components";
import { VISION_ITEMS, SECTION_BG } from "../constants/siteData";

const VisionSection = ({ isActive }) => {
  return (
    <Section $bg={SECTION_BG.vision}>
      <Container>
        <HeaderBlock $isActive={isActive}>
          <Eyebrow>
            <AccentBar />
            <SubLabel>OUR VISION</SubLabel>
          </Eyebrow>
          <MainTitle>창의와 도전정신으로 미래를 열어가겠습니다.</MainTitle>
          <SubDesc>
            정밀가공 분야에서 끊임없는 도전정신으로 한 분야에 매진하여 고객이
            원하는 SOLUTION을 제공하겠습니다.
          </SubDesc>
        </HeaderBlock>

        <Grid>
          {VISION_ITEMS.map((item, idx) => (
            <VisionCard key={item.num} $isActive={isActive} $delay={idx * 0.14}>
              <TopLine />
              <NumRow>
                <Num>{item.num}</Num>
                <NumLine />
              </NumRow>
              <ColTitle>{item.title}</ColTitle>
              <ColDesc>{item.desc}</ColDesc>
            </VisionCard>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

export default VisionSection;

const Section = styled.section`
  width: 100%;
  height: 100vh;
  background-image: ${({ $bg }) => $bg};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding-top: 80px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-top: 64px;
  }
`;

const Container = styled.div`
  max-width: 1320px;
  width: 100%;
  margin: 0 auto;
  padding: 0 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 20px;
  }
`;

const HeaderBlock = styled.div`
  margin-bottom: 56px;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transform: translateY(${({ $isActive }) => ($isActive ? "0" : "24px")});
  transition: all 0.7s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 24px;
  }
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
`;

const AccentBar = styled.span`
  width: 24px;
  height: 2px;
  background: ${({ theme }) => theme.colors.primary};
`;

const SubLabel = styled.span`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2.5px;
  color: ${({ theme }) => theme.colors.navy};
`;

const MainTitle = styled.h2`
  font-size: clamp(24px, 3vw, 40px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #111418;
  margin-bottom: 16px;
  line-height: 1.3;
  word-break: keep-all;
`;

const SubDesc = styled.p`
  font-size: clamp(14px, 1.15vw, 16px);
  color: #4b5563;
  line-height: 1.65;
  max-width: 600px;
  word-break: keep-all;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const TopLine = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: ${({ theme }) => theme.colors.primary};
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`;

const VisionCard = styled.div`
  position: relative;
  padding: 36px 32px 38px;
  background: #ffffff;
  border: 1px solid #e2e6ea;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transform: translateY(${({ $isActive }) => ($isActive ? "0" : "28px")});
  transition:
    opacity 0.65s ease ${({ $delay }) => $delay}s,
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => $delay}s,
    border-color 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    border-color: #cbd5e1;
    box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08);
    transform: translateY(-4px);

    ${TopLine} {
      width: 100%;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 18px 20px;
  }
`;

const NumRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 10px;
  }
`;

const Num = styled.span`
  font-size: 34px;
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #111418;
  font-variant-numeric: tabular-nums;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 22px;
  }
`;

const NumLine = styled.span`
  flex: 1;
  height: 1px;
  background: #e5e7eb;
`;

const ColTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: #111418;
  margin-bottom: 12px;
  letter-spacing: -0.02em;
  word-break: keep-all;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 16px;
    margin-bottom: 6px;
  }
`;

const ColDesc = styled.p`
  font-size: 14.5px;
  line-height: 1.72;
  color: #525c68;
  word-break: keep-all;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 13px;
    line-height: 1.55;
  }
`;
