import { router } from "expo-router";
import { OnboardingScreen } from "@/components/kids/onboarding-screen";
import { useApp } from "@/data/app-context";
import { INTRO_COPY } from "@/data/intro-copy";

export default function IntroHello() {
  const { lang } = useApp();
  const c = INTRO_COPY.hello[lang ?? "tr"];

  return (
    <OnboardingScreen
      progress={0.15}
      onBack={() => router.back()}
      character="kevo"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => router.push("/intro/questions")}
    />
  );
}
