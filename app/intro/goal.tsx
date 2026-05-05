import { useState } from "react";
import { router } from "expo-router";

import { OnboardingScreen, OptionCard } from "@/components/kids/onboarding-screen";
import { useApp, type DailyGoalMinutes } from "@/data/app-context";
import { INTRO_COPY, INTRO_OPTIONS } from "@/data/intro-copy";

export default function IntroGoal() {
  const { lang, dailyGoal, setDailyGoal } = useApp();
  const [sel, setSel] = useState<DailyGoalMinutes | null>(dailyGoal);

  const c = INTRO_COPY.goal[lang ?? "tr"];
  const options = INTRO_OPTIONS.goal[lang ?? "tr"];

  const pick = (id: DailyGoalMinutes) => {
    setSel(id);
    setDailyGoal(id);
  };

  return (
    <OnboardingScreen
      progress={0.85}
      onBack={() => router.back()}
      character="kevo"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => router.push("/intro/commitment")}
      ctaDisabled={!sel}
    >
      {options.map((o) => (
        <OptionCard
          key={o.id}
          emoji={o.emoji}
          label={o.label}
          sublabel={o.sub}
          isActive={sel === o.id}
          onPress={() => pick(o.id)}
        />
      ))}
    </OnboardingScreen>
  );
}
