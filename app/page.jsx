"use client";
import { useRef } from "react";
import IntroScreen from "@/src/components/IntroScreen";
import MainScreen from "@/src/molecule/MainScreen";
import UseFullPageBehavior from "@/src/molecule/UseFullPageBehavior";

export default function Home() {
  const mainRef = useRef(null);
  const { showIntro, currentSection } = UseFullPageBehavior();
  return (
    <main ref={mainRef} className="w-full relative h-screen overflow-hidden">
      {showIntro ? (
        <IntroScreen />
      ) : (
        <MainScreen currentSection={currentSection} />
      )}
    </main>
  );
}
