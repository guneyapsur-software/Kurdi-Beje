import { router } from "expo-router";

import { OnboardingScreen, OptionCard } from "@/components/kids/onboarding-screen";
import { useApp } from "@/data/app-context";
import { LANGS } from "@/data/languages";
import { INTRO_COPY } from "@/data/intro-copy";

export default function LanguageScreen() {
  const { lang, setLang } = useApp();
  const c = INTRO_COPY.kidLanguage[lang ?? "tr"];

  return (
    <OnboardingScreen
      progress={0.4}
      onBack={() => router.back()}
      character="kevo"
      bubbleText={c.bubble}
      title={c.title}
      subtitle={c.subtitle}
      ctaText={c.cta}
      onCta={() => router.push("/onboarding/level")}
      ctaDisabled={!lang}
    >
      {LANGS.map((l) => (
        <OptionCard
          key={l.code}
          emoji={l.flag}
          label={l.name}
          sublabel={l.nativeName}
          isActive={lang === l.code}
          onPress={() => setLang(l.code)}
        />
      ))}
    </OnboardingScreen>
  );
}
