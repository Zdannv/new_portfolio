import { Hero } from "@/components/sections/hero";
import { LevelSelect } from "@/components/sections/level-select";
import { AllLevels } from "@/components/sections/all-levels";
import { QuestLog } from "@/components/sections/quest-log";
import { SkillKeyboard } from "@/components/sections/skill-keyboard";
import { TrophyRoom } from "@/components/sections/trophy-room";
import { SavePoint } from "@/components/sections/save-point";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LevelSelect />
      <AllLevels />
      <QuestLog />
      <SkillKeyboard />
      <TrophyRoom />
      <SavePoint />
    </>
  );
}
