"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import ProjectCard from "./ProjectCard";

export default function ProjectSwiper() {
  const projects = [
    {
      src: "/chainsaw.webp",
      title: "체인소맨",
      description: "악마와 싸우는 사내의 이야기",
      startYear: "2023",
      duration: "3개월",
      platform: "Web",
    },
    {
      src: "/jujutsu.webp",
      title: "주술회전",
      description: "저주와 싸우는 주술사의 이야기",
      startYear: "2024",
      duration: "2개월",
      platform: "Mobile",
    },
    {
      src: "/kimetsu.webp",
      title: "귀멸의 칼날",
      description: "귀를 베는 소년의 성장기",
      startYear: "2022",
      duration: "4개월",
      platform: "Web",
    },
  ];

  return (
    <Swiper
      modules={[Navigation]}
      navigation
      spaceBetween={30}
      slidesPerView={2}
      className="w-full h-[600px]"
    >
      {projects.map((p, i) => (
        <SwiperSlide key={i}>
          <ProjectCard {...p} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
