/**
 * İlk açılışta uygulamanın UI dilini seçtiğimiz ekran.
 *
 * Akış:
 *   index.tsx → (lang yoksa) → pick-language → splash → welcome → ...
 *   Seçim AsyncStorage'a kaydedilir, bir daha sorulmaz.
 *
 * Tasarım: mode.tsx ile uyumlu — pembe/sarı/turkuaz gradient, büyük kartlar.
 */
import { useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  useSharedValue, useAnimatedStyle, withRepeat, withSequence, withTiming, Easing,
} from "react-native-reanimated";

import { KidCharacter } from "@/components/kids/kid-character";
import { KIDS_THEME, RADIUS, SHADOW, SPACING, TYPO } from "@/components/kids/design";
import { useApp } from "@/data/app-context";
import { LANGS, type LangCode } from "@/data/languages";

const { width: SW } = Dimensions.get("window");

// Her dil için kullanıcının dilinde başlık + alt yazı (kendi dilinde okuyabilsin)
const COPY: Record<LangCode, { title: string; subtitle: string; cta: string }> = {
  tr: { title: "Kürtçeyi hangi dille öğrenmek istediğini seç", subtitle: "Uygulamanın menü ve çevirileri seçtiğin dilde olacak.",      cta: "DEVAM ET" },
  en: { title: "Pick the language to learn Kurdish in",        subtitle: "Menus and translations will be in your chosen language.",  cta: "CONTINUE" },
  ku: { title: "Hilbijêre ka tu Kurdî bi kîjan zimanî hîn bibî", subtitle: "Menûya sepanê û werger dê bi zimanê te yê hilbijartî bin.", cta: "BIDOMÎNE" },
};

// Her dilin kendi dilinde "selam" — kart üzerinde sıcak, kişisel his verir
const GREETING: Record<LangCode, string> = {
  tr: "Merhaba",
  en: "Hello",
  ku: "Silav",
};

export default function PickLanguageScreen() {
  const { lang, setLang } = useApp();

  // Yumuşak yüzen emoji animasyonu
  const f1 = useSharedValue(0);
  const f2 = useSharedValue(0);

  useEffect(() => {
    f1.value = withRepeat(withSequence(
      withTiming(-12, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
      withTiming(0,   { duration: 1500, easing: Easing.inOut(Easing.sin) }),
    ), -1, false);
    f2.value = withRepeat(withSequence(
      withTiming(0,   { duration: 1700, easing: Easing.inOut(Easing.sin) }),
      withTiming(-14, { duration: 1700, easing: Easing.inOut(Easing.sin) }),
    ), -1, false);
  }, []);

  const f1Style = useAnimatedStyle(() => ({ transform: [{ translateY: f1.value }] }));
  const f2Style = useAnimatedStyle(() => ({ transform: [{ translateY: f2.value }] }));

  // Henüz seçim yapılmadıysa Türkçe metinler göster (default).
  const copy = COPY[lang ?? "tr"];

  const onContinue = () => {
    if (!lang) return;
    router.replace("/splash");
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={["#FFE0EC", "#FFF4DC", "#E1F5FE"] as unknown as readonly [string, string, ...string[]]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Dekoratif yüzen emoji'ler */}
      <Animated.Text style={[styles.deco, { top: 60, left: 30 }, f1Style]}>🌍</Animated.Text>
      <Animated.Text style={[styles.deco, { top: 90, right: 40 }, f2Style]}>✨</Animated.Text>
      <Animated.Text style={[styles.deco, { top: 200, left: 16, fontSize: 24 }, f2Style]}>💬</Animated.Text>
      <Animated.Text style={[styles.deco, { top: 180, right: 20, fontSize: 24 }, f1Style]}>⭐</Animated.Text>

      <SafeAreaView style={styles.safe}>
        {/* Üst başlık */}
        <View style={styles.header}>
          <KidCharacter character="kevo" size={80} bounce />
          <Text style={styles.title}>{copy.title}</Text>
          <Text style={styles.subtitle}>{copy.subtitle}</Text>
        </View>

        {/* 3 dil kartı */}
        <View style={styles.cards}>
          {LANGS.map((l) => (
            <LangCard
              key={l.code}
              isActive={lang === l.code}
              onPress={() => setLang(l.code)}
              name={l.nativeName}
              greeting={GREETING[l.code]}
            />
          ))}
        </View>

        {/* CTA */}
        <Pressable
          onPress={onContinue}
          disabled={!lang}
          style={({ pressed }) => [
            styles.cta,
            !lang && { opacity: 0.4 },
            lang && SHADOW(KIDS_THEME.primary, "lg"),
            pressed && lang && { transform: [{ scale: 0.97 }] },
          ]}
        >
          <LinearGradient
            colors={
              lang
                ? [KIDS_THEME.primary, KIDS_THEME.primaryDark] as unknown as readonly [string, string, ...string[]]
                : ["#CCC", "#AAA"] as unknown as readonly [string, string, ...string[]]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGrad}
          >
            <Text style={styles.ctaText}>{copy.cta}</Text>
            {lang && <Text style={styles.ctaArrow}>→</Text>}
          </LinearGradient>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

// =====================================================================
//  Tek dil kartı — beyaz, dil adı + o dilde "selam", aktifse pembe vurgu
// =====================================================================
function LangCard({
  isActive, onPress, name, greeting,
}: {
  isActive: boolean;
  onPress: () => void;
  name: string;
  greeting: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        SHADOW(isActive ? KIDS_THEME.primary : "#000", isActive ? "lg" : "sm"),
        {
          transform: [{ scale: isActive ? 1.03 : pressed ? 0.98 : 1 }],
          borderColor: isActive ? KIDS_THEME.primary : "rgba(0,0,0,0.06)",
          borderWidth: isActive ? 3 : 1,
        },
      ]}
    >
      <View style={styles.cardLeft}>
        {/* Üst: o dildeki selam — küçük, italic, soft */}
        <Text style={[
          styles.cardGreeting,
          { color: isActive ? KIDS_THEME.primary : KIDS_THEME.smoke },
        ]}>
          “{greeting}”
        </Text>
        {/* Alt: dil adı — büyük, bold */}
        <Text style={[
          styles.cardName,
          { color: isActive ? KIDS_THEME.primaryDark : KIDS_THEME.graphite },
        ]}>
          {name}
        </Text>
      </View>

      {/* Sağ: aktifse check */}
      <View style={styles.cardRight}>
        {isActive && (
          <View style={styles.checkCircle}>
            <Text style={styles.checkTxt}>✓</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: KIDS_THEME.bg },
  safe: { flex: 1, paddingHorizontal: SPACING.lg, paddingTop: SPACING.xl, paddingBottom: SPACING.lg },

  deco: { position: "absolute", fontSize: 32, opacity: 0.85 },

  header: { alignItems: "center", marginBottom: SPACING.xl, gap: 10 },
  title: { ...TYPO.h1, color: KIDS_THEME.primaryDark, textAlign: "center", marginTop: 8, paddingHorizontal: SPACING.md },
  subtitle: { ...TYPO.body, color: KIDS_THEME.graphite, textAlign: "center", paddingHorizontal: SPACING.md },

  cards: { flex: 1, gap: SPACING.md, justifyContent: "center" },

  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.xl,
    backgroundColor: "#FFFFFF",
    minHeight: 96,
  },
  cardLeft: { flex: 1, gap: 4 },
  cardGreeting: {
    fontSize: 13,
    fontStyle: "italic",
    letterSpacing: 0.4,
    fontWeight: "600",
  },
  cardName: { ...TYPO.h1, fontSize: 22 },
  cardRight: { width: 32, alignItems: "flex-end" },
  checkCircle: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: KIDS_THEME.primary,
    alignItems: "center", justifyContent: "center",
  },
  checkTxt: { color: "#FFFFFF", fontFamily: "Arial", fontSize: 14, fontWeight: "900" },

  cta: { borderRadius: RADIUS.xl, overflow: "hidden", marginTop: SPACING.lg },
  ctaGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 10,
  },
  ctaText: { ...TYPO.button, color: "#fff" },
  ctaArrow: { fontSize: 22, color: "#fff", fontFamily: "Arial" },
});
