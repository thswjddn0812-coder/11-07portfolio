import { educationData } from "@/data";
import { GraduationCap } from "lucide-react";
import { useRef, useState, useEffect, memo } from "react";

// ✅ Intersection Observer 훅 (재사용 가능)
const useVisibility = (threshold = 0.2) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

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

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

// ✅ 개별 학력 카드 (불필요한 리렌더링 방지)
const EducationCard = memo(({ edu, delay }) => {
  const getTagStyle = (tag) =>
    tag === "졸업" ? "bg-gray-600 text-gray-200" : "bg-red-500 text-white";

  return (
    <div
      className="bg-slate-800 p-5 rounded-lg flex items-center gap-4 border border-slate-700 
                 hover:scale-[1.02] transition-transform duration-300 animate__animated animate__fadeInLeft"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={`flex-shrink-0 p-3 rounded-full ${edu.bgColor}`}>
        {edu.icon}
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-center mb-1">
          <h4 className="text-lg font-semibold text-white">{edu.title}</h4>

          <div className="flex gap-2">
            {edu.tags.map((tag) => (
              <span
                key={tag}
                className={`text-xs font-medium px-2 py-0.5 rounded ${getTagStyle(
                  tag
                )}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="text-gray-400">{edu.description}</p>
        <p className="text-sm text-gray-500 mt-1">{edu.period}</p>
      </div>
    </div>
  );
});

const Education = () => {
  const [eduRef, eduVisible] = useVisibility(0.2);

  return (
    <section
      ref={eduRef}
      className={`transition-all duration-700 ${
        eduVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
      }`}
    >
      {/* 타이틀 */}
      <header className="flex items-center gap-3 mb-6">
        <GraduationCap className="w-8 h-8 text-white" />
        <h2 className="text-2xl font-bold text-white">Education</h2>
      </header>

      {/* 학력 리스트 */}
      <div className="space-y-6">
        {educationData.map((edu, i) => (
          <EducationCard key={edu.title} edu={edu} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
};

export default Education;
