import { Redirect } from "expo-router";
import { View } from "react-native";

import { useApp } from "@/data/app-context";
import { KIDS_THEME } from "@/components/kids/design";

/**
 * Açılış yönlendiricisi.
 *   • AsyncStorage'tan dil yüklenene kadar boş ekran (flicker önleyici).
 *   • Dil yoksa  → /pick-language (ilk açılış)
 *   • Dil varsa  → /splash (normal akış)
 */
export default function Index() {
  const { lang, langReady } = useApp();

  if (!langReady) {
    // Yüklenirken — KurdîBêje arka plan rengi, flicker önleyici
    return <View style={{ flex: 1, backgroundColor: KIDS_THEME.bg }} />;
  }

  if (!lang) return <Redirect href="/pick-language" />;
  return <Redirect href="/splash" />;
}
