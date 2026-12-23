import { useState, useEffect, useRef, useCallback } from "react";

/**
 * @param {number} mainSectionCount - 100vh를 차지하는 메인 섹션 개수 (현재 3개: Hero, Vision, Product)
 * @param {React.RefObject} footerRef - Footer DOM 참조 (높이 계산용)
 */
export const useFullPageScroll = (mainSectionCount, footerRef) => {
  // 0 ~ mainSectionCount - 1: 메인 섹션 / mainSectionCount: Footer 노출 상태
  const [currentSection, setCurrentSection] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const isScrollingRef = useRef(false);
  const touchStartYRef = useRef(0);

  const maxIndex = mainSectionCount; // Footer 포함 최대 인덱스 (3)

  // Footer 높이 측정 (리사이즈 대응)
  useEffect(() => {
    const updateFooterHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };
    updateFooterHeight();
    window.addEventListener("resize", updateFooterHeight);
    return () => window.removeEventListener("resize", updateFooterHeight);
  }, [footerRef]);

  const moveToSection = useCallback(
    (targetIndex) => {
      if (isScrollingRef.current) return;
      const clamped = Math.max(0, Math.min(targetIndex, maxIndex));
      if (clamped === currentSection) return;

      isScrollingRef.current = true;
      setCurrentSection(clamped);

      // 트랙패드 연속 이벤트 방지용 락 (애니메이션 시간과 동기화)
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 750);
    },
    [currentSection, maxIndex],
  );

  // 마우스 휠 이벤트
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 15) return; // 미세한 터치패드 떨림 무시
      if (e.deltaY > 0) {
        moveToSection(currentSection + 1);
      } else {
        moveToSection(currentSection - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentSection, moveToSection]);

  // 키보드 방향키 지원
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        moveToSection(currentSection + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        moveToSection(currentSection - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSection, moveToSection]);

  // 모바일 터치 스와이프 지원
  useEffect(() => {
    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      const diff = touchStartYRef.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) < 50) return;
      if (diff > 0) {
        moveToSection(currentSection + 1);
      } else {
        moveToSection(currentSection - 1);
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentSection, moveToSection]);

  // 현재 섹션에 따른 translateY 계산 (Footer는 마지막 섹션에서 높이만큼만 살짝 이동)
  const translateY =
    currentSection === maxIndex
      ? `calc(-${(mainSectionCount - 1) * 100}vh - ${footerHeight}px)`
      : `-${currentSection * 100}vh`;

  return { currentSection, moveToSection, translateY };
};
