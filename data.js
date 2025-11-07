import {
  Film,
  Code2,
  Monitor,
  Server,
  Database,
  Layers,
  Wrench,
  GraduationCap,
  Award,
  School,
  Star,
} from "lucide-react";
export const projects = [
  {
    href: "/ChainsawMan",
    src: "/체인소맨.jpg",
    title: "체인소맨",
    description: "지옥 같은 현실 속에서 살아남는 \n 악마 사냥꾼 이야기",
    startYear: "2019",
    duration: "7년",
    platform: "Netflix",
  },
  {
    href: "/JujutsuKaisen",
    src: "/주술회전.jpg",
    title: "주술회전",
    description:
      "저주가 넘치는 세상 속에서 저주를\n 퇴치하는 주술사들의 이야기",
    startYear: "2020",
    duration: "5년",
    platform: "Netflix",
  },
  {
    href: "/DemonSlayer",
    src: "/귀멸의칼날.jpg",
    title: "귀멸의 칼날",
    description:
      "가족을 잃은 소년이 귀살대가 되어 \n여동생을 인간으로 되돌리려는 여정",
    startYear: "2019",
    duration: "6년",
    platform: "Netflix",
  },
  {
    href: "/SpyFamily",
    src: "/스파이패밀리.jpg",
    title: "스파이 패밀리",
    description: "서로의 정체를 숨긴 위장 가족의 \n 스파이 액션 코미디",
    startYear: "2022",
    duration: "3년",
    platform: "Disney+",
  },
  {
    href: "/AttackOnTitan",
    src: "/진격의거인.jpg",
    title: "진격의 거인",
    description:
      "거인이 모든 것을 지배하는 세상, \n 자유를 향한 인류의 처절한 싸움",
    startYear: "2013",
    duration: "10년",
    platform: "Laftel",
  },
];
export const skillsData = [
  {
    icon: <Monitor className="w-8 h-8 text-red-500" />,
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"],
  },
  {
    icon: <Server className="w-8 h-8 text-red-500" />,
    title: "Backend",
    skills: ["NodeJs", "Express", "NestJS", "Python", "Django"],
  },
  {
    icon: <Database className="w-8 h-8 text-red-500" />,
    title: "Database",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"],
  },
  {
    icon: <Layers className="w-8 h-8 text-red-500" />,
    title: "DevOps",
    skills: ["Docker", "AWS", "Github Actions", "Vercel", "Nginx"],
  },
  {
    icon: <Wrench className="w-8 h-8 text-blue-500" />,
    title: "Tools",
    skills: ["Git", "FigJam", "Postman", "Jira", "Slack"],
  },
];
export const educationData = [
  {
    icon: <School className="w-6 h-6 text-white" />,
    bgColor: "bg-red-600",
    title: "서류대학교",
    tags: ["학사", "졸업"],
    description: "컴퓨터공학",
    period: "2018.03 - 2023.02",
  },
  {
    icon: <School className="w-6 h-6 text-white" />,
    bgColor: "bg-red-600",
    title: "카이스트",
    tags: ["석사", "재학"],
    description: "인공지능",
    period: "2023.03 - 2024.02",
  },
];
export const certificatesData = [
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "정보처리기사",
    tags: ["국가기술자격"],
    description: "한국데이터산업진흥원",
    period: "2023.06",
  },
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "AWS Solutions Architect Associate",
    tags: ["클라우드"],
    description: "Amazon Web Services",
    period: "2023.09",
  },
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "SQLD",
    tags: ["데이터베이스"],
    description: "한국데이터산업진흥원",
    period: "2023.12",
  },
];

<div className="w-full min-h-screen **bg-black/95** text-gray-200 py-24 px-4 sm:px-6 lg:px-8 shadow-2xl">
  <div className="container mx-auto max-w-7xl">
    <div className="text-center mb-16">
      <div className="flex justify-center items-center gap-2">
        <Code2 className="w-8 h-8 text-red-500" />
        <h2 className="text-3xl sm:text-4xl font-bold text-white">기술 스택</h2>
      </div>
      <p className="text-lg text-gray-400 mt-4">
        다양한 장르를 소화하는 기술들
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {skillsData.map((category) => (
        <div
          key={category.title}
          className="bg-slate-800 p-6 rounded-lg shadow-lg 
                           border border-slate-700 
                           transition-transform duration-300 ease-in-out hover:scale-105"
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="w-8 h-8 text-white" />
          <h3 className="text-2xl font-bold text-white">학력</h3>
        </div>
        <div className="space-y-6">
          {educationData.map((edu) => (
            <div
              key={edu.title}
              className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
            >
              <div className={`flex-shrink-0 p-3 rounded-full ${edu.bgColor}`}>
                {edu.icon}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-lg font-semibold text-white">
                    {edu.title}
                  </h4>
                  <div className="flex gap-2">
                    {edu.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs font-medium px-2 py-0.5 rounded ${
                          tag === "졸업"
                            ? "bg-gray-600 text-gray-200"
                            : "bg-red-500 text-white"
                        }`}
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
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-8 h-8 text-white" />
          <h3 className="text-2xl font-bold text-white">자격증</h3>
        </div>
        <div className="space-y-6">
          {certificatesData.map((cert) => (
            <div
              key={cert.title}
              className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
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
    </div>
  </div>
</div>;
