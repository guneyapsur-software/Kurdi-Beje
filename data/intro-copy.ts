/**
 * Yetişkin onboarding akışı (intro/*) için 3 dilli çeviri sözlüğü.
 *
 * Kullanım:
 *   import { INTRO_COPY } from "@/data/intro-copy";
 *   const c = INTRO_COPY.hello[lang ?? "tr"];
 *   <OnboardingScreen bubbleText={c.bubble} title={c.title} ... />
 *
 * Yeni ekran eklerken: hello'yu örnek alıp bu dosyaya ekle.
 */
import type { LangCode } from "./languages";

type IntroScreenCopy = {
  bubble: string;
  title: string;
  subtitle: string;
  cta: string;
};

type IntroEntry = Record<LangCode, IntroScreenCopy>;

// ====================================================================
//  hello.tsx — "Tanıştığımıza memnun oldum"
// ====================================================================
const hello: IntroEntry = {
  tr: {
    bubble: "Merhaba! Ben Kevo, sana Kürtçe öğreteceğim 🎉",
    title: "Tanıştığımıza memnun oldum!",
    subtitle: "Sana özel bir öğrenme planı hazırlayacağım.",
    cta: "DEVAM ET",
  },
  en: {
    bubble: "Hi! I'm Kevo, I'll teach you Kurdish 🎉",
    title: "Nice to meet you!",
    subtitle: "I'll prepare a personalised learning plan for you.",
    cta: "CONTINUE",
  },
  ku: {
    bubble: "Silav! Ez Kevo me, ez ê Kurdî hînî te bikim 🎉",
    title: "Kêfxweş bûm bi nasîna te!",
    subtitle: "Ez ê ji bo te plana fêrbûnê amade bikim.",
    cta: "BERDEWAM",
  },
};

// ====================================================================
//  questions.tsx — "Önce seni tanıyalım"
// ====================================================================
const questions: IntroEntry = {
  tr: {
    bubble: "Sana özel bir plan hazırlamam için 3 kısa soru!",
    title: "Önce seni tanıyalım",
    subtitle: "Cevaplarına göre dersleri kişiselleştirebilirim.",
    cta: "TAMAM, BAŞLAYALIM",
  },
  en: {
    bubble: "Just 3 quick questions so I can tailor your plan!",
    title: "Let's get to know you first",
    subtitle: "I'll personalise lessons based on your answers.",
    cta: "OK, LET'S START",
  },
  ku: {
    bubble: "3 pirsên kurt da ku ez planê li gorî te amade bikim!",
    title: "Pêşî em te nas bikin",
    subtitle: "Ez ê dersan li gorî bersivên te kesane bikim.",
    cta: "BAŞ E, EM DEST PÊ BIKIN",
  },
};

// ====================================================================
//  level.tsx — "Şu an ne durumdasın?"
// ====================================================================
const level: IntroEntry = {
  tr: {
    bubble: "Kürtçe seviyen ne?",
    title: "Şu an ne durumdasın?",
    subtitle: "Sana uygun başlangıç noktasını seçeceğim.",
    cta: "DEVAM ET",
  },
  en: {
    bubble: "What's your Kurdish level?",
    title: "Where are you right now?",
    subtitle: "I'll pick the right starting point for you.",
    cta: "CONTINUE",
  },
  ku: {
    bubble: "Asta te ya Kurdî çi ye?",
    title: "Tu niha li ku derê yî?",
    subtitle: "Ez ê xala destpêkê ya li gorî te hilbijêrim.",
    cta: "BERDEWAM",
  },
};

// Seviye seçenekleri (level.tsx OptionCard'ları)
const LEVEL_OPTIONS: Record<LangCode, { label: string; sub: string }[]> = {
  tr: [
    { label: "Hiç bilmiyorum",   sub: "Sıfırdan başlamak istiyorum" },
    { label: "Birkaç kelime",     sub: "Selam, teşekkür gibi" },
    { label: "Basit cümleler",    sub: "Günlük konuşma kurabilirim" },
    { label: "Farklı konular",    sub: "Konuşabiliyorum" },
    { label: "Akıcı konuşuyorum", sub: "Kelime hazinesini geliştirmek istiyorum" },
  ],
  en: [
    { label: "I don't know any",  sub: "I'd like to start from scratch" },
    { label: "A few words",        sub: "Hi, thanks, etc." },
    { label: "Simple sentences",   sub: "I can hold short everyday talks" },
    { label: "Various topics",     sub: "I can converse" },
    { label: "I speak fluently",   sub: "I want to expand my vocabulary" },
  ],
  ku: [
    { label: "Tu kes nizanim",        sub: "Ez dixwazim ji sifrê dest pê bikim" },
    { label: "Çend peyv",              sub: "Silav, spas, hwd." },
    { label: "Hevokên sade",           sub: "Ez dikarim danûstandinên rojane bikim" },
    { label: "Mijarên cuda",           sub: "Ez dikarim biaxivim" },
    { label: "Ez bi rehetî diaxivim",  sub: "Ez dixwazim peyvên xwe zêde bikim" },
  ],
};

// ====================================================================
//  level-done.tsx — "Mükemmel!"
// ====================================================================
const levelDone: IntroEntry = {
  tr: {
    bubble: "Harika! Şimdi sana özel bir plan hazırlıyorum 🎯",
    title: "Mükemmel!",
    subtitle: "En baştan başlayalım — adım adım ilerleyeceğiz.",
    cta: "DEVAM ET",
  },
  en: {
    bubble: "Great! I'm building a personalised plan for you 🎯",
    title: "Perfect!",
    subtitle: "Let's start from the beginning — step by step.",
    cta: "CONTINUE",
  },
  ku: {
    bubble: "Pir baş! Niha ez planeke kesane ji bo te amade dikim 🎯",
    title: "Pir bi kêf!",
    subtitle: "Em ji destpêkê dest pê bikin — gav bi gav.",
    cta: "BERDEWAM",
  },
};

// ====================================================================
//  routine.tsx — "Bir günlük rutin oluşturalım"
// ====================================================================
const routine: IntroEntry = {
  tr: {
    bubble: "Düzenli pratik en iyi sonucu verir 💪",
    title: "Bir günlük rutin oluşturalım",
    subtitle: "Her gün biraz pratik yaparak hızla ilerleyebilirsin.",
    cta: "DEVAM ET",
  },
  en: {
    bubble: "Consistent practice yields the best results 💪",
    title: "Let's build a daily routine",
    subtitle: "A little practice every day adds up fast.",
    cta: "CONTINUE",
  },
  ku: {
    bubble: "Tatbîqa birêkûpêk encama herî baş dide 💪",
    title: "Em rûtîna rojane çêbikin",
    subtitle: "Bi tatbîqa rojane ya hindik tu zû pêş dikevî.",
    cta: "BERDEWAM",
  },
};

// ====================================================================
//  goal.tsx — "Ne kadar zamanın var?"
// ====================================================================
const goal: IntroEntry = {
  tr: {
    bubble: "Günlük hedefin ne?",
    title: "Ne kadar zamanın var?",
    subtitle: "Sana hatırlatma gönderirim. İstediğin zaman değiştirebilirsin.",
    cta: "HEDEFİMİ BELİRLEDİM",
  },
  en: {
    bubble: "What's your daily goal?",
    title: "How much time do you have?",
    subtitle: "I'll send you reminders. You can change this anytime.",
    cta: "I'M IN",
  },
  ku: {
    bubble: "Armanca te ya rojane çi ye?",
    title: "Te çiqas wext heye?",
    subtitle: "Ez ê bîranînan ji te re bişînim. Tu dikarî her dem biguherînî.",
    cta: "MIN ARMANC HILBIJART",
  },
};

// Hedef seçenekleri (goal.tsx OptionCard'ları) — minutes, label, sub
const GOAL_OPTIONS: Record<LangCode, { id: 5 | 10 | 15 | 20; emoji: string; label: string; sub: string }[]> = {
  tr: [
    { id: 5,  emoji: "🌱", label: "Günde 5 dakika",  sub: "Rahat — başlangıç için ideal" },
    { id: 10, emoji: "🌳", label: "Günde 10 dakika", sub: "Normal — hızlı ilerleme" },
    { id: 15, emoji: "🌟", label: "Günde 15 dakika", sub: "Ciddi — çok kelime öğren" },
    { id: 20, emoji: "🚀", label: "Günde 20 dakika", sub: "Yoğun — uzman seviye" },
  ],
  en: [
    { id: 5,  emoji: "🌱", label: "5 min a day",  sub: "Casual — perfect to start" },
    { id: 10, emoji: "🌳", label: "10 min a day", sub: "Regular — fast progress" },
    { id: 15, emoji: "🌟", label: "15 min a day", sub: "Serious — lots of vocabulary" },
    { id: 20, emoji: "🚀", label: "20 min a day", sub: "Intense — expert level" },
  ],
  ku: [
    { id: 5,  emoji: "🌱", label: "Rojê 5 deqîqe",  sub: "Hêsan — ji bo destpêkê baş e" },
    { id: 10, emoji: "🌳", label: "Rojê 10 deqîqe", sub: "Asayî — pêşveçûna zû" },
    { id: 15, emoji: "🌟", label: "Rojê 15 deqîqe", sub: "Ciddî — gelek peyv hîn bibe" },
    { id: 20, emoji: "🚀", label: "Rojê 20 deqîqe", sub: "Tund — asta pispor" },
  ],
};

// ====================================================================
//  commitment.tsx — "Hazırsın!"
//  bubble içinde {words} dinamik (haftalık tahmini kelime sayısı)
// ====================================================================
const commitment: Record<LangCode, { bubble: (words: number) => string; title: string; subtitle: string; cta: string }> = {
  tr: {
    bubble: (w) => `İlk hafta ${w} yeni kelime öğreneceksin! 🌟`,
    title: "Hazırsın!",
    subtitle: "Hadi ilk dersini birlikte yapalım. Söz veriyorum, çok eğleneceksin!",
    cta: "HADİ BAŞLAYALIM",
  },
  en: {
    bubble: (w) => `In your first week you'll learn ${w} new words! 🌟`,
    title: "You're ready!",
    subtitle: "Let's do your first lesson together. I promise — it'll be fun!",
    cta: "LET'S GO",
  },
  ku: {
    bubble: (w) => `Di hefta yekem de tu ${w} peyvên nû hîn dibî! 🌟`,
    title: "Tu amade yî!",
    subtitle: "Em dersa yekem bi hev re bikin. Soz didim — pir xweş e!",
    cta: "EM DEST PÊ BIKIN",
  },
};

// ====================================================================
//  level.tsx (kid onboarding) — "Seviyeni seç"
// ====================================================================
const kidLevel: IntroEntry = {
  tr: {
    bubble: "Kürtçe seviyeni seç, sana özel başlayalım!",
    title: "Seviyeni seç",
    subtitle: "Endişelenme, istediğin zaman değiştirebilirsin.",
    cta: "HADİ BAŞLAYALIM",
  },
  en: {
    bubble: "Pick your Kurdish level so I can tailor it to you!",
    title: "Choose your level",
    subtitle: "No worries — you can change it anytime.",
    cta: "LET'S GO",
  },
  ku: {
    bubble: "Asta xwe ya Kurdî hilbijêre, da ku ez ji bo te kesane bikim!",
    title: "Asta xwe hilbijêre",
    subtitle: "Bê fikar — tu dikarî her dem biguherînî.",
    cta: "EM DEST PÊ BIKIN",
  },
};

// Seviye seçenekleri (level.tsx kid OptionCard'ları)
const KID_LEVEL_OPTIONS: Record<LangCode, { id: "a1" | "a2" | "b1" | "b2"; emoji: string; label: string; sub: string }[]> = {
  tr: [
    { id: "a1", emoji: "🌱", label: "A1 · Başlangıç", sub: "Hiç bilmeyenler için" },
    { id: "a2", emoji: "🌿", label: "A2 · Temel",     sub: "Birkaç kelime biliyorum" },
    { id: "b1", emoji: "🌳", label: "B1 · Orta",      sub: "Cümle kurabiliyorum" },
    { id: "b2", emoji: "🏔️", label: "B2 · İleri",    sub: "Akıcı konuşuyorum" },
  ],
  en: [
    { id: "a1", emoji: "🌱", label: "A1 · Beginner",     sub: "Brand new to Kurdish" },
    { id: "a2", emoji: "🌿", label: "A2 · Basic",        sub: "I know a few words" },
    { id: "b1", emoji: "🌳", label: "B1 · Intermediate", sub: "I can form sentences" },
    { id: "b2", emoji: "🏔️", label: "B2 · Advanced",    sub: "I speak fluently" },
  ],
  ku: [
    { id: "a1", emoji: "🌱", label: "A1 · Destpêk",   sub: "Ji bo kesên ku tu kes nizanin" },
    { id: "a2", emoji: "🌿", label: "A2 · Bingehîn", sub: "Çend peyvan dizanim" },
    { id: "b1", emoji: "🌳", label: "B1 · Navîn",     sub: "Ez dikarim hevokan çêbikim" },
    { id: "b2", emoji: "🏔️", label: "B2 · Pêşketî", sub: "Bi rehetî diaxivim" },
  ],
};

// ====================================================================
//  language.tsx (kid onboarding) — "Dil seç"
// ====================================================================
const kidLanguage: IntroEntry = {
  tr: {
    bubble: "Hangi dilde uygulamayı kullanmak istersin?",
    title: "Dil seç",
    subtitle: "Uygulamanın menü ve çeviri dili. Kürtçe öğretimi her durumda devam eder.",
    cta: "DEVAM ET",
  },
  en: {
    bubble: "Which language should the app be in?",
    title: "Pick a language",
    subtitle: "App menus and translations. Kurdish teaching continues either way.",
    cta: "CONTINUE",
  },
  ku: {
    bubble: "Tu dixwazî sepan bi kîjan zimanî bi kar bînî?",
    title: "Zimanê hilbijêre",
    subtitle: "Menûya sepanê û werger. Hînkirina Kurdî her dem berdewam dike.",
    cta: "BERDEWAM",
  },
};

export const INTRO_COPY = {
  hello,
  questions,
  level,
  levelDone,
  routine,
  goal,
  commitment,
  kidLanguage,
  kidLevel,
};

export const INTRO_OPTIONS = {
  level:    LEVEL_OPTIONS,
  goal:     GOAL_OPTIONS,
  kidLevel: KID_LEVEL_OPTIONS,
};
