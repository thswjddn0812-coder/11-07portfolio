import { skillsData } from "@/data";
import { Code2 } from "lucide-react";
import { useRef, useEffect, useState } from "react";
const useVisibility = (threshold = 0.2) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [elementRef, isVisible];
};

const TechStack = () => {
  const [skillsRef, skillsVisible] = useVisibility(0.2);

  return (
    <div
      ref={skillsRef}
      className={`transition-all duration-700 ${
        skillsVisible
          ? "animate__animated animate__fadeInUp"
          : "opacity-0 translate-y-10"
      }`}
    >
      {/* 타이틀 */}
      <div className="text-center mb-16">
        <div className="flex justify-center items-center gap-2">
          <Code2 className="w-8 h-8 text-red-500" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Tech Stack
          </h2>
        </div>
        <p className="text-lg text-gray-400 mt-4">
          다양한 장르를 소화하는 기술들
        </p>
      </div>

      {/* 기술 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {skillsData.map((category, i) => (
          <div
            key={category.title}
            className={`bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 
              transition-transform duration-300 ease-in-out hover:scale-105
              ${
                skillsVisible
                  ? "animate__animated animate__fadeInUp"
                  : "opacity-0"
              }`}
            style={{
              animationDelay: `${i * 0.2}s`,
            }}
          >
            <div className="flex items-center mb-4">
              {category.icon}
              <h3 className="text-xl font-semibold text-white ml-3">
                {category.title}
              </h3>
            </div>

            <ul className="space-y-2">
              {category.skills.map((skill) => (
                <li key={skill} className="text-gray-300">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
