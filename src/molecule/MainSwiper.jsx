"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "animate.css";
import "@/src/styles/swiperCustom.css";

import Link from "next/link";
import ProjectCard from "@/src/molecule/ProjectCard";
import { projects } from "@/data";

export default function MainSwiper() {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={40}
      slidesPerView={3} // 한 번에 보이는 슬라이드 수
      slidesPerGroup={1} // 한 번에 이동하는 슬라이드 수
      loop={true} // 무한 루프
      navigation={true} // 좌우 버튼 활성화
      pagination={{ clickable: true }} // 밑에 점 표시
      speed={600} // 이동 속도 (부드럽게)
      className="relative"
      breakpoints={{
        320: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 20 },
        768: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 30 },
        1280: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 40 },
      }}
    >
      {projects.map((project, i) => (
        <SwiperSlide key={i} className="flex justify-center py-4">
          <Link href={project.href}>
            <ProjectCard
              className="animate__animated animate__zoomInDown"
              src={project.src}
              title={project.title}
              description={project.description}
              startYear={project.startYear}
              duration={project.duration}
              platform={project.platform}
            />
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
