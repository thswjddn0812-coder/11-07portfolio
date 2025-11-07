"use client";
import { Film } from "lucide-react";

export default function IntroScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
      {/* Tailwind의 'animate-pulse'로 로딩 느낌 주기 */}
      <div className="flex flex-col items-center animate__animated animate__flash ">
        <Film className="text-red-700 w-[80px] h-[80px]" />
        {/* 여기 "DEVELOPER CINEMA"를 "SON CINEMA" 같은 걸로 바꿔도 돼! */}
        <span className="text-white text-2xl mt-4 tracking-widest">
          DEVELOPER CINEMA
        </span>
        <span className="text-gray-400 text-lg mt-2">Now Loading...</span>
      </div>
    </div>
  );
}
