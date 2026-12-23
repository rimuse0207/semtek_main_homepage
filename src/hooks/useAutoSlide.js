import { useState, useEffect, useCallback } from "react";

export const useAutoSlide = (totalSlides, intervalMs = 5000) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, intervalMs);
    return () => clearInterval(timer);
  }, [nextSlide, intervalMs, currentSlide]); // 수동 클릭 시 타이머 리셋

  return { currentSlide, goToSlide };
};
