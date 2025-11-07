import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";
import { certificatesData } from "@/data";

// ✅ Intersection Observer 훅 분리
const useObserver = (threshold = 0.2) => {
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

const Certificates = () => {
  const [certRef, certVisible] = useObserver(0.2);

  return (
    <div
      ref={certRef}
      className={`transition-all duration-700 ${
        certVisible
          ? "animate__animated animate__fadeInRight"
          : "opacity-0 translate-x-10"
      }`}
    >
      {/* 타이틀 */}
      <div className="flex items-center gap-3 mb-6">
        <Award className="w-8 h-8 text-white" />
        <h3 className="text-2xl font-bold text-white">Certificates</h3>
      </div>

      {/* 자격증 리스트 */}
      <div className="space-y-6">
        {certificatesData.map((cert) => (
          <div
            key={cert.title}
            className="bg-slate-800 p-5 rounded-lg flex items-center gap-4 border border-slate-700 hover:scale-[1.02] transition-transform duration-300"
          >
            <div className={`flex-shrink-0 p-3 rounded-full ${cert.bgColor}`}>
              {cert.icon}
            </div>

            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-lg font-semibold text-white">
                  {cert.title}
                </h4>
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-600 text-white">
                  {cert.tags[0]}
                </span>
              </div>
              <p className="text-gray-400">{cert.description}</p>
              <p className="text-sm text-gray-500 mt-1">{cert.period}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
