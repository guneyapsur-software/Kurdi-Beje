import { router } from "expo-router";

import { OnboardingScreen, OptionCard } from "@/components/kids/onboarding-screen";
import { useApp } from "@/data/app-context";
import { INTRO_COPY, INTRO_OPTIONS } from "@/data/intro-copy";

export default function LevelScreen() {
  const { lang, lvl, setLvl } = useApp();
  const c = INTRO_COPY.kidLevel[lang ?? "tr"];
  const LEVELS = INTRO_OPTIONS.kidLevel[lang ?? "tr"];

  return (
    <OnboardingScreen
      progress={0.7}
      onBack={() => router.back()}
      character="sterk"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => lvl && router.replace("/(tabs)")}
      ctaDisabled={!lvl}
    >
      {LEVELS.map((lv) => (
        <OptionCard
          key={lv.id}
          emoji={lv.emoji}
          label={lv.label}
          sublabel={lv.sub}
          isActive={lvl === lv.id}
          onPress={() => setLvl(lv.id)}
        />
      ))}
    </OnboardingScreen>
  );
}
