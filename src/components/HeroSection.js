import React from "react";
import styled, { keyframes } from "styled-components";
import { HERO_SLIDES } from "../constants/siteData";
import { useAutoSlide } from "../hooks/useAutoSlide";

const HeroSection = ({ onScrollDown }) => {
  const { currentSlide, goToSlide } = useAutoSlide(HERO_SLIDES.length, 6000);

  return (
    <Section>
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <SlideItem key={slide.id} $isActive={isActive}>
            <BgImage
              $image={slide.image}
              $bgPosition={slide.bgPosition}
              $bgTransform={slide.bgTransform}
              $isActive={isActive}
            />
            <Overlay $overlay={slide.overlay} />

            <ContentWrapper>
              <Content $isActive={isActive} $offset={slide.contentOffset}>
                <Eyebrow>
                  <AccentLine />
                  <span>{slide.category}</span>
                </Eyebrow>
                <Title $isBrand={slide.isBrandTitle}>{slide.title}</Title>
                <Desc>{slide.desc}</Desc>
              </Content>
            </ContentWrapper>
          </SlideItem>
        );
      })}

      {/* 하단 컨트롤 바 */}
      <BottomBar>
        <SlideControls>
          {HERO_SLIDES.map((slide, idx) => (
            <IndicatorBtn
              key={slide.id}
              $isActive={idx === currentSlide}
              onClick={() => goToSlide(idx)}
            >
              <IndicatorTop>
                <Num>0{idx + 1}</Num>
                <Label>{slide.category}</Label>
              </IndicatorTop>
              <ProgressTrack>
                <ProgressFill $isActive={idx === currentSlide} />
              </ProgressTrack>
            </IndicatorBtn>
          ))}
        </SlideControls>

        <ScrollHint onClick={onScrollDown}>
          <span>SCROLL</span>
          <ScrollLine />
        </ScrollHint>
      </BottomBar>
    </Section>
  );
};

export default HeroSection;

const progressAnim = keyframes`
  from { width: 0%; }
  to { width: 100%; }
`;

const scrollLineAnim = keyframes`
  0% { transform: scaleY(0); transform-origin: top; }
  50% { transform: scaleY(1); transform-origin: top; }
  51% { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
`;

const Section = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #0f1722;
`;

const SlideItem = styled.div`
  position: absolute;
  inset: 0;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  pointer-events: ${({ $isActive }) => ($isActive ? "auto" : "none")};
  transition: opacity 0.9s ease;
`;

const BgImage = styled.div`
  position: absolute;
  inset: -2%; /* 미세 회전 시 모서리 빈틈 방지 */
  background-image: url(${({ $image }) => $image});
  background-size: cover;
  background-position: ${({ $bgPosition }) => $bgPosition || "center center"};
  transform: ${({ $bgTransform, $isActive }) =>
    $isActive
      ? $bgTransform || "scale(1)"
      : `${$bgTransform || "scale(1)"} scale(1.03)`};
  transition: transform 5.5s ease-out;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ $overlay }) => $overlay};
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1320px;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 24px;
  }
`;

const Content = styled.div`
  color: #ffffff;
  max-width: 600px;
  margin-top: ${({ $offset }) => $offset || "0"};
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transform: translateY(${({ $isActive }) => ($isActive ? "0" : "22px")});
  transition:
    opacity 0.8s ease 0.15s,
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-top: -12vh;
  }
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;

  span {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 2.5px;
    color: rgba(255, 255, 255, 0.9);
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.25);
  }
`;

const AccentLine = styled.span`
  width: 28px;
  height: 2px;
  background: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.h1`
  font-size: ${({ $isBrand }) =>
    $isBrand ? "clamp(46px, 5.6vw, 74px)" : "clamp(28px, 3.6vw, 48px)"};
  font-weight: 800;
  letter-spacing: ${({ $isBrand }) => ($isBrand ? "0.08em" : "-0.025em")};
  line-height: 1.28;
  white-space: pre-line;
  word-break: keep-all;
  margin-bottom: 20px;
  text-shadow: 0 4px 20px rgba(8, 20, 38, 0.28);
`;

const Desc = styled.p`
  font-size: clamp(15px, 1.25vw, 18px);
  font-weight: 400;
  line-height: 1.72;
  color: rgba(255, 255, 255, 0.92);
  max-width: 500px;
  word-break: keep-all;
  text-shadow: 0 2px 12px rgba(8, 20, 38, 0.3);
`;

const BottomBar = styled.div`
  position: absolute;
  bottom: 44px;
  left: 50%;
  transform: translateX(-50%);
  max-width: 1320px;
  width: 100%;
  padding: 0 32px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  z-index: 10;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    bottom: 28px;
    padding: 0 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
`;

const SlideControls = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 14px;
    width: 100%;
  }
`;

const IndicatorBtn = styled.button`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 140px;
  text-align: left;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex: 1;
    width: auto;
  }
`;

const IndicatorTop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Num = styled.span`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #ffffff;
`;

const Label = styled.span`
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: rgba(255, 255, 255, 0.72);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 2px;
  background: rgba(255, 255, 255, 0.28);
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${({ theme }) => theme.colors.primary};
  width: 0;
  animation: ${({ $isActive }) => ($isActive ? progressAnim : "none")} 5s linear
    forwards;
`;

const ScrollHint = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    align-self: center;
  }
`;

const ScrollLine = styled.div`
  width: 1px;
  height: 32px;
  background: rgba(255, 255, 255, 0.75);
  animation: ${scrollLineAnim} 2.2s infinite ease-in-out;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 20px;
  }
`;
