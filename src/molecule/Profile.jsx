// components/ProfileCard.jsx 또는 src/molecule/ProfileCard.jsx (경로에 맞춰 사용)
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image"; // 프로필 사진을 위해 next/image 임포트
import Link from "next/link"; // 링크를 위해 next/link 임포트
import { User, Phone, Mail, Github, MapPin } from "lucide-react"; // 필요한 아이콘 임포트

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

const Profile = ({
  profileImageSrc = "/크리스프랫.webp", // 기본 프로필 이미지 경로 (public 폴더에 넣어주세요)
  name = "발징우",
  title = "프론트엔드 개발자",
  phone = "010-9435-0448",
  email = "thswjddn0812@gmail.com",
  githubLink = "https://github.com/thswjddn0812-coder",
  location = "인천",
}) => {
  const [profileRef, profileVisible] = useObserver(0.2);

  // 개인 정보 데이터 배열
  const personalInfo = [
    {
      icon: <Phone className="w-5 h-5 text-blue-400" />,
      label: "Phone",
      value: phone,
      href: `tel:${phone}`,
    },
    {
      icon: <Mail className="w-5 h-5 text-green-400" />,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: <Github className="w-5 h-5 text-purple-400" />,
      label: "GitHub",
      value: "Link",
      href: githubLink,
    },
    {
      icon: <MapPin className="w-5 h-5 text-red-400" />,
      label: "Location",
      value: location,
    },
  ];

  return (
    <div
      ref={profileRef}
      className={`transition-all duration-700 ${
        profileVisible
          ? "animate__animated animate__fadeInLeft" // 애니메이션 방향을 왼쪽으로 변경 (Certificates와 대비)
          : "opacity-0 -translate-x-10" // 초기 상태를 왼쪽으로 이동하여 숨김
      } bg-slate-900 p-8 rounded-lg shadow-xl border border-slate-700`}
    >
      {/* 타이틀 */}
      <div className="flex items-center gap-3 mb-8">
        <User className="w-8 h-8 text-white" />
        <h3 className="text-2xl font-bold text-white">About Me</h3>
      </div>

      {/* 프로필 이미지 및 이름 */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg mb-4">
          <Image
            src={profileImageSrc}
            alt={name}
            layout="fill"
            objectFit="cover"
            className="rounded-full"
          />
        </div>
        <h4 className="text-3xl font-bold text-white mb-1">{name}</h4>
        <p className="text-blue-400 text-lg">{title}</p>
      </div>

      {/* 개인 정보 리스트 */}
      <div className="space-y-5">
        {personalInfo.map((info, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 rounded-md bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors duration-300"
          >
            <div className="flex-shrink-0">{info.icon}</div>
            <div className="flex-grow">
              <p className="text-sm text-gray-400">{info.label}</p>
              {info.href ? (
                <Link
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:text-blue-400 transition-colors duration-200"
                >
                  {info.value}
                </Link>
              ) : (
                <p className="text-white font-medium">{info.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
