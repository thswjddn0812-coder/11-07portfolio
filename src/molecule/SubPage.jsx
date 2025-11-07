"use client";
import { useEffect, useRef, useState } from "react";
import MovieScreen from "@/src/molecule/MovieScreen";
import Ticket from "@/src/molecule/Ticket";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const SubPage = ({ Psrc }) => {
  const ticketRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 } // 30% 이상 보이면 애니메이션 실행
    );

    if (ticketRef.current) observer.observe(ticketRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[url('/배경2.png')] pt-[50px] bg-fixed bg-no-repeat bg-cover min-h-screen">
      <Link href="/">
        <button className="fixed top-[40px] left-[40px] z-50 w-[50px] h-[50px] rounded-full bg-red-600 flex justify-center items-center hover:scale-105 transition-transform shadow-lg">
          <ArrowLeft className="text-white" />
        </button>
      </Link>

      <MovieScreen src={Psrc} />
      <div
        ref={ticketRef}
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
        }`}
      >
        <Ticket />
      </div>
    </div>
  );
};

export default SubPage;
