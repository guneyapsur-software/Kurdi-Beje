import { useState } from "react";
import { router } from "expo-router";

import { OnboardingScreen, OptionCard } from "@/components/kids/onboarding-screen";
import { useApp, type ProficiencyLevel } from "@/data/app-context";
import { INTRO_COPY, INTRO_OPTIONS } from "@/data/intro-copy";

const OPTION_IDS: { id: ProficiencyLevel; emoji: string }[] = [
  { id: "new",      emoji: "🌱" },
  { id: "basic",    emoji: "👋" },
  { id: "simple",   emoji: "💬" },
  { id: "varied",   emoji: "📖" },
  { id: "advanced", emoji: "🎓" },
];

export default function IntroLevel() {
  const { lang, proficiency, setProficiency } = useApp();
  const [sel, setSel] = useState<ProficiencyLevel | null>(proficiency);

  const c = INTRO_COPY.level[lang ?? "tr"];
  const options = INTRO_OPTIONS.level[lang ?? "tr"];

  const pick = (id: ProficiencyLevel) => {
    setSel(id);
    setProficiency(id);
  };

  return (
    <OnboardingScreen
      progress={0.45}
      onBack={() => router.back()}
      character="kevo"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => router.push("/intro/level-done")}
      ctaDisabled={!sel}
    >
      {OPTION_IDS.map((o, i) => (
        <OptionCard
          key={o.id}
          emoji={o.emoji}
          label={options[i].label}
          sublabel={options[i].sub}
          isActive={sel === o.id}
          onPress={() => pick(o.id)}
        />
      ))}
    </OnboardingScreen>
  );
}
