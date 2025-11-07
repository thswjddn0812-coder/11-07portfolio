import MainTitle from "./MainTitle";

import Certificates from "./molecule/Certificates";

import Education from "./molecule/Education";

import MainSwiper from "./molecule/MainSwiper";

import Profile from "./molecule/Profile";

import TechStack from "./molecule/TechStack";

const MainContents = ({ currentSection }) => {
  return (
    <div
      className="w-full h-full transition-transform duration-1000 ease-in-out relative z-10"
      style={{ transform: `translateY(-${currentSection * 100}vh)` }}
    >
      <div className="relative w-full h-screen flex flex-col">
        <MainTitle />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-7xl overflow-visible">
          <MainSwiper />
        </div>
      </div>

      <div className="w-full h-full overflow-y-auto">
        <div className="container mx-auto max-w-7xl">
          <TechStack />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
            <Education />

            <Certificates />
          </div>
        </div>
      </div>

      <div className="w-full h-screen bg-transparent text-gray-200 py-24 px-4 sm:px-6 lg:px-8 shadow-2xl flex items-center justify-center">
        <div className="container mx-auto max-w-7xl">
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default MainContents;
