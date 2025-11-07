import ProjectCard from "@/src/molecule/ProjectCard";
import Image from "next/image";
import Link from "next/link";

const Backup = () => {
  return (
    <div className="relative w-screen h-screen">
      <Image
        src="https://images.unsplash.com/photo-1520088258008-0f0a636a00a9?w=1080"
        alt="샘플 이미지"
        fill
        className="object-cover blur-md brightness-75"
        priority
      ></Image>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-[100px] ">
        <Link href={"/ChainsawMan"}>
          <ProjectCard
            src={"/체인소1.webp"}
            title={"체인소맨"}
            description={"지옥 같은 현실 속에서 살아남는 \n 악마 사냥꾼 이야기"}
            startYear={"2019"}
            duration={"7년"}
            platform={"Netflix"}
          ></ProjectCard>
        </Link>
        <Link href={"/JujutsuKaisen"}>
          <ProjectCard
            src={"/주술회전2.jpg"}
            title={"주술회전"}
            description={
              "저주가 넘치는 세상 속에서 저주를\n 퇴치하는 주술사들의 이야기"
            }
            startYear={"2020"}
            duration={"5년"}
            platform={"Netflix"}
          ></ProjectCard>
        </Link>
        <Link href={"/DemonSlayer"}>
          <ProjectCard
            src={"/귀칼2.PNG"}
            title={"귀멸의 칼날"}
            description={
              "가족을 잃은 소년이 귀살대가 되어 \n여동생을 인간으로 되돌리려는 여정"
            }
            startYear={"2019"}
            duration={"6년"}
            platform={"Netflix"}
          ></ProjectCard>
        </Link>
      </div>
    </div>
  );
};

export default Backup;
