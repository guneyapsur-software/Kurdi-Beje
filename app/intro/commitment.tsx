import { router } from "expo-router";
import { OnboardingScreen } from "@/components/kids/onboarding-screen";
import { useApp } from "@/data/app-context";
import { INTRO_COPY } from "@/data/intro-copy";

export default function IntroCommitment() {
  const { lang, dailyGoal, setAge, setLvl } = useApp();
  const words = (dailyGoal ?? 10) * 2 * 5; // ~2 kelime/dk × 5 gün

  const c = INTRO_COPY.commitment[lang ?? "tr"];

  const start = () => {
    setAge("adult");
    setLvl("a1");
    router.replace("/(tabs)");
  };

  return (
    <OnboardingScreen
      progress={1.0}
      onBack={() => router.back()}
      character="sterk"
      bubbleText={c.bubble(words)}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={start}
    />
  );
}
