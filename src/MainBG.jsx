import Image from "next/image";

const MainBG = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Image
        src="/배경1.png"
        alt="샘플 이미지"
        fill
        className="object-cover brightness-75"
        priority
      />
    </div>
  );
};

export default MainBG;
