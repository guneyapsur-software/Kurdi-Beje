import { router } from "expo-router";
import { OnboardingScreen } from "@/components/kids/onboarding-screen";
import { useApp } from "@/data/app-context";
import { INTRO_COPY } from "@/data/intro-copy";

export default function IntroQuestions() {
  const { lang } = useApp();
  const c = INTRO_COPY.questions[lang ?? "tr"];

  return (
    <OnboardingScreen
      progress={0.30}
      onBack={() => router.back()}
      character="sterk"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => router.push("/onboarding/placement")}
    />
  );
}
