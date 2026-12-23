export const COMPANY_INFO = {
  name: "(주)샘텍",
  engName: "SEMTEK",
  address: "경기도 성남시 분당구 판교로 255번길 28, 9층",
  tel: "031-000-0000",
  fax: "031-000-0001",
  copyright: "© 2026 (주)샘텍 All Rights Reserved.",
  familySites: [
    { name: "관계사 A", url: "https://example.com" },
    { name: "관계사 B", url: "https://example.com" },
  ],
};

export const MENU_LIST = [
  {
    title: "회사소개",
    path: "/company",
    subMenus: [
      { name: "CEO 인사말", path: "/company/ceo" },
      { name: "회사연혁", path: "/company/history" },
      // { name: "조직도", path: "/company/organization" },
      { name: "오시는길", path: "/company/location" },
    ],
  },
  {
    title: "정밀공구분야",
    path: "/tools",
    subMenus: [
      { name: "사업소개", path: "/tools/business" },
      { name: "제품소개", path: "/tools/products" },
    ],
  },
  {
    title: "기계가공 및 조립분야",
    path: "/machining",
    subMenus: [
      { name: "사업소개", path: "/machining/business" },
      { name: "제조공정", path: "/machining/process" },
      { name: "보유장비현황", path: "/machining/equipment" },
    ],
  },
  {
    title: "인재채용",
    path: "/recruit",
    subMenus: [],
  },
  {
    title: "고객지원",
    path: "/support",
    subMenus: [],
  },
];
export const HERO_SLIDES = [
  {
    id: 1,
    category: "COMPANY INFO",
    title: "SEMTEK",
    isBrandTitle: true,
    desc: "창의와 도전정신으로 미래를 열어가겠습니다.",
    image: "/images/semtek.png",
    // 파란 하늘을 살리면서 좌측 텍스트 가독성 + 하단 수평 안정감을 주는 이중 그라데이션
    overlay:
      "linear-gradient(108deg, rgba(10, 28, 52, 0.56) 0%, rgba(16, 46, 82, 0.24) 46%, rgba(16, 46, 82, 0.0) 74%), linear-gradient(to top, rgba(10, 18, 30, 0.55) 0%, rgba(10, 18, 30, 0.0) 32%)",
    bgPosition: "right bottom",
    // 로우앵글 기울기 미세 보정 및 좌측 하단 풀밭 크롭 (필요시 rotate 각도만 조절)
    bgTransform: "scale(1.06) rotate(0.8deg) translateY(1.5%)",
    contentOffset: "-6vh", // 텍스트를 살짝 위로 올려 우측 하단 건물과 대각선 균형 맞춤
  },
  {
    id: 2,
    category: "WHEEL",
    title: "웨이퍼 EDGE 그라인딩 기술",
    isBrandTitle: false,
    desc: "정밀치수의 적층구조로 높은 면조도와 공구 수명을 동시에 확보합니다.",
    image: "./images/second.png",
    overlay:
      "linear-gradient(to right, rgba(12, 16, 24, 0.80) 0%, rgba(12, 16, 24, 0.40) 100%)",
    bgPosition: "center center",
    bgTransform: "scale(1)",
    contentOffset: "0",
  },
  {
    id: 3,
    category: "MACHINING & ASSEMBLY",
    title: "각종 소재의 특성에 적합한\n설계 및 정밀가공 대응",
    isBrandTitle: false,
    desc: "정확한 가공, 누적공차를 고려한 조립, 깨끗한 외관 및 안전한 납품까지 최선을 다합니다.",
    image: "./images/third.png",
    overlay:
      "linear-gradient(to right, rgba(12, 16, 24, 0.82) 0%, rgba(12, 16, 24, 0.38) 100%)",
    bgPosition: "center center",
    bgTransform: "scale(1)",
    contentOffset: "0",
  },
];

export const SECTION_BG = {
  vision:
    'linear-gradient(to bottom, rgba(255, 255, 255, 0.90) 0%, rgba(248, 250, 252, 0.90) 100%), url("./images/inside.jpg")',
  product:
    'linear-gradient(to bottom, rgba(248, 250, 252, 0.94) 0%, rgba(255, 255, 255, 0.96) 100%), url("https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1920&q=80")',
};

export const VISION_ITEMS = [
  {
    num: "01",
    title: "정밀 형상가공 관리",
    desc: "웨이퍼 EDGE 그라인딩 휠을 개발하여, 정밀치수의 적층구조로 수명이 길고 높은 면조도를 제공합니다.",
  },
  {
    num: "02",
    title: "공정 맞춤형 대응",
    desc: "다양한 가공생산설비를 보유하여 각종 소재의 특성에 적합한 설계 및 정밀가공을 제공합니다.",
  },
  {
    num: "03",
    title: "현장 중심 기술 축적",
    desc: "지속적인 설비 고도화와 공정 데이터 축적을 통해 안정적인 제조 파트너십을 이어갑니다.",
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 1,
    category: "Wheel",
    name: "제품1",
    spec: "제품설명1",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    category: "Wheel",
    name: "제품2",
    spec: "제품설명2",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    category: "기계가공 · Parts",
    name: "제품3",
    spec: "제품설명3",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
  },
];
