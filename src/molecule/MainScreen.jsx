// MainScreen.jsx
import MainBG from "@/src/MainBG";
import MainContents from "@/src/MainContents";

// ✅ currentSection을 Props로 받습니다.
const MainScreen = ({ currentSection }) => {
  return (
    <>
      {/* 1. 고정 배경 */}
      <MainBG />
      {/* 2. 스크롤 콘텐츠에 Props를 전달 */}
      <MainContents currentSection={currentSection} />
    </>
  );
};

export default MainScreen;
