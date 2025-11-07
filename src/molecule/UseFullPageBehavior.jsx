import { useState, useEffect, useRef } from "react";
const UseFullPageBehavior = () => {
  const NUM_SECTIONS = 3;
  const SCROLL_DELAY_MS = 1000;
  const [showIntro, setShowIntro] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const isScrolling = useRef(false);
  const currentSectionRef = useRef(currentSection);
  useEffect(() => {
    currentSectionRef.current = currentSection;
  }, [currentSection]);
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500);
    let handleWheel;
    if (!showIntro) {
      handleWheel = (e) => {
        if (isScrolling.current) return;
        const delta = e.deltaY;
        let current = currentSectionRef.current;
        let nextSection = current;
        const goingDown = delta > 0 && current < NUM_SECTIONS - 1;
        const goingUp = delta < 0 && current > 0;
        if (goingDown) {
          nextSection = current + 1;
        } else if (goingUp) {
          nextSection = current - 1;
        }
        if (nextSection !== current) {
          e.preventDefault();
          isScrolling.current = true;
          setCurrentSection(nextSection);
          setTimeout(() => {
            isScrolling.current = false;
          }, SCROLL_DELAY_MS);
        }
      };
      window.addEventListener("wheel", handleWheel, { passive: false });
    }
    return () => {
      clearTimeout(timer);
      if (handleWheel) {
        window.removeEventListener("wheel", handleWheel);
      }
    };
  }, [showIntro]);

  return { showIntro, currentSection };
};

export default UseFullPageBehavior;
