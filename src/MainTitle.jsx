import { Film } from "lucide-react";

const MainTitle = () => {
  return (
    <section className="mt-5 flex flex-col items-center gap-5 text-center">
      <h1 className="flex items-center justify-center gap-4 text-white animate__animated animate__zoomInDown">
        <Film className="text-red-700 w-14 h-14" />
        <span className="text-2xl font-semibold tracking-wide">
          DEVELOPER CINEMA
        </span>
      </h1>
      <p className="text-[#D1D5DC] text-lg animate__animated animate__zoomInDown">
        지금 상영 중인 프로젝트
      </p>
    </section>
  );
};

export default MainTitle;
