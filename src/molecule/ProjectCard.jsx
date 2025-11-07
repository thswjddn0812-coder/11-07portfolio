import Image from "next/image";
import Text from "../atom/Text";
import Box from "../atom/Box";
import { useState } from "react";

const ProjectCard = ({
  src,
  title,
  description,
  startYear,
  duration,
  platform,
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="w-[346px] h-[519px] relative transition-transform duration-300 hover:scale-105 animate__animated animate__fadeInDown"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full h-1/2 overflow-hidden rounded-t-2xl">
        <Image
          src={src}
          alt="체인소맨 이미지"
          fill
          className="object-cover object-top"
        />
      </div>
      <div className="bg-[#FEF5CF] w-full h-1/2 absolute bottom-0 left-0 rounded-b-2xl">
        <div className="py-[32px] px-[24px]">
          <div className="flex relative">
            <div>
              <Text
                text={title}
                tailWind={
                  "font-bold text-[20px] absolute top-[10px] left-[10px] "
                }
              ></Text>
              <Text
                text={description}
                tailWind={"text-[15px] absolute top-[40px] left-[10px] "}
              ></Text>
              <Text
                text={startYear}
                tailWind={
                  "font-bold text-[15px] absolute top-[10px] right-[10px]"
                }
              ></Text>
              <Text
                text={duration}
                tailWind={"text-[15px] absolute top-[30px] right-[10px]"}
              ></Text>
              <Box
                text={platform}
                tailWind={
                  "w-[50px] h-[30px] bg-red-500 flex justify-center items-center text-white rounded-2xl absolute top-[100px] left-[10px]"
                }
              ></Box>
            </div>
            <div className="flex items-end absolute top-[150px] left-[50px] w-[200px]">
              {[
                2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 2, 1,
                3, 2, 1, 3, 2,
              ].map((w, i) => (
                <div
                  key={i}
                  className="bg-[#111] h-[40px] mr-[2px]"
                  style={{
                    flexGrow: w,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
