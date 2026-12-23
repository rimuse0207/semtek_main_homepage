import React from "react";
import styled from "styled-components";
import { FEATURED_PRODUCTS, SECTION_BG } from "../constants/siteData";

const ProductSection = ({ isActive }) => {
  return (
    <Section $bg={SECTION_BG.product}>
      <Container>
        <TopRow $isActive={isActive}>
          <div>
            <Eyebrow>
              <AccentBar />
              <SubLabel>PRODUCTS</SubLabel>
            </Eyebrow>
            <Title>주요 제품 안내</Title>
          </div>
          <MoreBtn onClick={() => alert("제품소개 상세 페이지로 이동 예정")}>
            전체 제품 보기 →
          </MoreBtn>
        </TopRow>

        <ProductGrid>
          {FEATURED_PRODUCTS.map((item, idx) => (
            <ProductCard
              key={item.id}
              $isActive={isActive}
              $delay={idx * 0.12}
              onClick={() => alert(`'${item.name}' 상세 페이지로 이동 예정`)}
            >
              <TopLine />
              <ThumbBox>
                <img src={item.image} alt={item.name} />
              </ThumbBox>

              <InfoBox>
                <MetaRow>
                  <Num>{item.num}</Num>
                  <MetaLine />
                  <CategoryText>{item.category}</CategoryText>
                </MetaRow>

                <ProductName>{item.name}</ProductName>
                <ProductSpec>{item.spec}</ProductSpec>

                <DetailLink>
                  <span>자세히 보기</span>
                  <span>→</span>
                </DetailLink>
              </InfoBox>
            </ProductCard>
          ))}
        </ProductGrid>
      </Container>
    </Section>
  );
};

export default ProductSection;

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

const TopRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 44px;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  transform: translateY(${({ $isActive }) => ($isActive ? "0" : "24px")});
  transition: all 0.7s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 20px;
  }
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 8px;
  }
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

const Title = styled.h2`
  font-size: clamp(24px, 3vw, 40px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #111418;
  line-height: 1.3;
`;

const MoreBtn = styled.button`
  padding: 11px 22px;
  border: 1px solid #111418;
  background: #ffffff;
  color: #111418;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.2px;
  transition: all 0.25s ease;

  &:hover {
    background: #111418;
    color: #ffffff;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 7px 14px;
    font-size: 12px;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const TopLine = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  width: 0;
  height: 3px;
  background: ${({ theme }) => theme.colors.primary};
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
`;

const DetailLink = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
  transition: all 0.25s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const ProductCard = styled.article`
  position: relative;
  background: #ffffff;
  border: 1px solid #e2e6ea;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
  cursor: pointer;
  display: flex;
  flex-direction: column;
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

    img {
      transform: scale(1.06);
    }

    ${DetailLink} {
      color: ${({ theme }) => theme.colors.primaryDark};
      transform: translateX(4px);
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    height: 124px;
  }
`;

const ThumbBox = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #eaecef;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 120px;
    flex-shrink: 0;
    aspect-ratio: auto;
    height: 100%;
  }
`;

const InfoBox = styled.div`
  padding: 24px 26px 26px;
  display: flex;
  flex-direction: column;
  flex: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 12px 14px;
    justify-content: center;
  }
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-bottom: 6px;
    gap: 8px;
  }
`;

const Num = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: #111418;
  font-variant-numeric: tabular-nums;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 13px;
  }
`;

const MetaLine = styled.span`
  width: 16px;
  height: 1px;
  background: #cbd5e1;
`;

const CategoryText = styled.span`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProductName = styled.h3`
  font-size: 19px;
  font-weight: 700;
  color: #111418;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
  word-break: keep-all;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 15px;
    margin-bottom: 4px;
  }
`;

const ProductSpec = styled.p`
  font-size: 14px;
  line-height: 1.65;
  color: #525c68;
  word-break: keep-all;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 12px;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;
