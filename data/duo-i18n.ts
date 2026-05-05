/**
 * Duo (yetişkin) içerik için TR/EN/KU çeviri haritası.
 *
 * duo-content.ts dosyasındaki başlıklar Türkçe sabit. Burada her
 * section/unit ID'si için 3 dilli karşılığı tutuyoruz. Path screen
 * ve diğer ekranlar `localizeSection` / `localizeUnit` helper'ları
 * üzerinden çevrilmiş başlığı alır.
 *
 * Eksik veya bilinmeyen ID için fallback: orijinal Türkçe başlık.
 */
import type { LangCode } from "./languages";

type Tri = Record<LangCode, string>;
type Entry = { title: Tri; subtitle: Tri };

// ====================================================================
//  Sections (4)
// ====================================================================
export const SECTION_I18N: Record<string, Entry> = {
  s1: {
    title:    { tr: "Başlangıç",  en: "Beginner",            ku: "Destpêk" },
    subtitle: { tr: "A1 · Destpêk", en: "A1 · Beginner",     ku: "A1 · Destpêk" },
  },
  s2: {
    title:    { tr: "Temel",      en: "Basic",               ku: "Bingehîn" },
    subtitle: { tr: "A2 · Bingehîn", en: "A2 · Basic",       ku: "A2 · Bingehîn" },
  },
  s3: {
    title:    { tr: "Orta",       en: "Intermediate",        ku: "Navîn" },
    subtitle: { tr: "B1 · Navîn",  en: "B1 · Intermediate",  ku: "B1 · Navîn" },
  },
  s4: {
    title:    { tr: "Üst-Orta",   en: "Upper-Intermediate",  ku: "Serwerî" },
    subtitle: { tr: "B2 · Serwerî", en: "B2 · Upper-Intermediate", ku: "B2 · Serwerî" },
  },
};

// ====================================================================
//  Units (28)
// ====================================================================
export const UNIT_I18N: Record<string, Entry> = {
  // A1
  u1:  { title: { tr: "Silav",          en: "Greetings",      ku: "Silav" },
         subtitle: { tr: "Selamlaş ve teşekkür et",  en: "Say hello and thank you",  ku: "Silav û spas" } },
  u2:  { title: { tr: "Zamirler",       en: "Pronouns",       ku: "Cînav" },
         subtitle: { tr: "Ez, tu, ew · Ben, sen, o", en: "Ez, tu, ew · I, you, he/she", ku: "Ez, tu, ew" } },
  u3:  { title: { tr: "Kendini Tanıt",  en: "Introduce Yourself", ku: "Xwe Bidanasîne" },
         subtitle: { tr: "Adın · nereli · yaş",      en: "Name · origin · age",     ku: "Nav · ji ku · temen" } },
  u4:  { title: { tr: "Sayılar",        en: "Numbers",        ku: "Hejmar" },
         subtitle: { tr: "Hejmar 1-20", en: "Numbers 1-20", ku: "Hejmar 1-20" } },
  u5:  { title: { tr: "Aile",           en: "Family",         ku: "Malbat" },
         subtitle: { tr: "Malbat · anne, baba, kardeş", en: "Malbat · mother, father, sibling", ku: "Dayik, bav, xwişk/bira" } },
  u6:  { title: { tr: "Renkler",        en: "Colours",        ku: "Reng" },
         subtitle: { tr: "Reng · sor, şîn, kesk", en: "Reng · red, blue, green", ku: "Sor, şîn, kesk" } },
  u7:  { title: { tr: "Yeme İçme",      en: "Food & Drink",   ku: "Xwarin" },
         subtitle: { tr: "Xwarin û vexwarin", en: "Eating and drinking", ku: "Xwarin û vexwarin" } },
  u8:  { title: { tr: "Zaman",          en: "Time",           ku: "Dem" },
         subtitle: { tr: "Dem · gün, saat, hafta", en: "Day, hour, week", ku: "Roj, demjimêr, hefte" } },
  u8b: { title: { tr: "Hayvan Sesleri", en: "Animal Sounds",  ku: "Dengên Heywanan" },
         subtitle: { tr: "Dengên heywanan · ses + hayvan", en: "Animal sound + animal", ku: "Deng + heywan" } },
  u8c: { title: { tr: "Soru Sorma",     en: "Asking Questions", ku: "Pirsîn" },
         subtitle: { tr: "Pirsîn · kim, ne, nerede", en: "Who, what, where", ku: "Kî, çi, li ku derê" } },
  u8d: { title: { tr: "Bu / Şu",        en: "This / That",    ku: "Ev / Ew" },
         subtitle: { tr: "Ev / Ew · işaret sıfatları", en: "Demonstratives", ku: "Cînavên nîşander" } },
  u8e: { title: { tr: "Şarkı Zamanı",   en: "Song Time",      ku: "Dema Stranan" },
         subtitle: { tr: "Stranên zarokan · şarkıyla öğren", en: "Kids' songs", ku: "Stranên zarokan" } },
  u8f: { title: { tr: "Kev'in Masalları", en: "Kev's Tales",  ku: "Çîrokên Kev" },
         subtitle: { tr: "Çîrokên Kev · kısa hikayeler", en: "Short stories", ku: "Çîrokên kurt" } },
  u8g: { title: { tr: "Boya & Çiz",     en: "Paint & Draw",   ku: "Reng û Resim" },
         subtitle: { tr: "Reng û resim · şekiller", en: "Colours & shapes", ku: "Şikil û reng" } },

  // A2
  u9:  { title: { tr: "Ev",             en: "Home",           ku: "Mal" },
         subtitle: { tr: "Mal · oda, mutfak, salon", en: "Room, kitchen, lounge", ku: "Ode, metbex, salon" } },
  u10: { title: { tr: "Vücut",          en: "Body",           ku: "Bedena Me" },
         subtitle: { tr: "Bedena me · göz, kulak, el", en: "Eye, ear, hand", ku: "Çav, guh, dest" } },
  u11: { title: { tr: "Giysiler",       en: "Clothes",        ku: "Cil û Berg" },
         subtitle: { tr: "Cil û berg", en: "Clothes & garments", ku: "Cil û berg" } },
  u12: { title: { tr: "Hava ve Mevsim", en: "Weather & Seasons", ku: "Hewa û Demsal" },
         subtitle: { tr: "Hewa û demsalan", en: "Weather and seasons", ku: "Hewa û demsal" } },
  u13: { title: { tr: "Hayvanlar",      en: "Animals",        ku: "Heywan" },
         subtitle: { tr: "Heywan · evcil ve yabani", en: "Pets and wild", ku: "Heywanên kedî û çolê" } },
  u14: { title: { tr: "Günlük Rutin",   en: "Daily Routine",  ku: "Rûtîna Rojane" },
         subtitle: { tr: "Tevgerên rojane", en: "Daily activities", ku: "Tevgerên rojane" } },
  u15: { title: { tr: "Şehir",          en: "City",           ku: "Bajar" },
         subtitle: { tr: "Bajar · sokak, dükkan, yol", en: "Street, shop, road", ku: "Kuçe, dikan, rê" } },
  u15b:{ title: { tr: "Para ve Çarşı",  en: "Money & Market", ku: "Pere û Çarşû" },
         subtitle: { tr: "Pere û çarşû", en: "Money and market", ku: "Pere û çarşû" } },
  u15c:{ title: { tr: "Sağlık Temel",   en: "Health Basics",  ku: "Tenduristî" },
         subtitle: { tr: "Tenduristî · doktor, hasta", en: "Doctor, patient", ku: "Bijîşk, nexweş" } },
  u15d:{ title: { tr: "Ezafe (-ê / -a)", en: "Ezafe (-ê / -a)", ku: "Ezafe (-ê / -a)" },
         subtitle: { tr: "İsim + isim/sıfat bağlama", en: "Linking nouns and adjectives", ku: "Girêdana navdêran" } },
  u15e:{ title: { tr: "Bir / Birkaç (-ek)", en: "A / Some (-ek)", ku: "Yek / Çend (-ek)" },
         subtitle: { tr: "Belirsiz hâl", en: "Indefinite form", ku: "Halê nediyar" } },
  u15f:{ title: { tr: "Emir Kipi",      en: "Imperative",     ku: "Fermanî" },
         subtitle: { tr: "Were! Bixwe! · komutlar", en: "Commands", ku: "Were! Bixwe!" } },
  u15g:{ title: { tr: "İstemek / Yapabilmek", en: "Want / Can", ku: "Bixwazî / Bikarî" },
         subtitle: { tr: "Modal fiiller + subjunctive", en: "Modal verbs", ku: "Lêkerên modal" } },

  // B1
  u16: { title: { tr: "Geçmiş Zaman",   en: "Past Tense",     ku: "Demên Buhurî" },
         subtitle: { tr: "Demên buhurî", en: "Past tense", ku: "Demên buhurî" } },
  u17: { title: { tr: "Meslekler",      en: "Professions",    ku: "Karûbar" },
         subtitle: { tr: "Karûbar · doktor, öğretmen", en: "Doctor, teacher, ...", ku: "Bijîşk, mamoste" } },
  u18: { title: { tr: "Sağlık",         en: "Health",         ku: "Tenduristî" },
         subtitle: { tr: "Tenduristî · doktor, ağrı", en: "Doctor, pain", ku: "Bijîşk, êş" } },
  u19: { title: { tr: "Hikayeler",      en: "Stories",        ku: "Çîrok" },
         subtitle: { tr: "Çîrok · kısa anlatılar", en: "Short narratives", ku: "Çîrokên kurt" } },
  u19b:{ title: { tr: "Eğitim",         en: "Education",      ku: "Perwerde" },
         subtitle: { tr: "Perwerde · okul, ders, sınav", en: "School, lesson, exam", ku: "Dibistan, ders, ezmûn" } },
  u19c:{ title: { tr: "Teknoloji",      en: "Technology",     ku: "Teknolojî" },
         subtitle: { tr: "Teknolojî · telefon, internet", en: "Phone, internet", ku: "Telefon, înternet" } },
  u19d:{ title: { tr: "Kendi (xwe)",    en: "Self (xwe)",     ku: "Xwe" },
         subtitle: { tr: "Dönüşlü zamir", en: "Reflexive pronoun", ku: "Cînavê veger" } },

  // B2
  u20: { title: { tr: "Gelecek Zaman",  en: "Future Tense",   ku: "Demên Bê" },
         subtitle: { tr: "Demên bê · ne yapacaksın?", en: "Future tense", ku: "Demên bê" } },
  u21: { title: { tr: "Şart Kipi",      en: "Conditional",    ku: "Şertî" },
         subtitle: { tr: "Eger ... bibe · Eğer olursa", en: "If ... then", ku: "Eger ... bibe" } },
  u22: { title: { tr: "Karşılaştırma",  en: "Comparison",     ku: "Berhevdan" },
         subtitle: { tr: "Ji ... mezintir · daha büyük", en: "Comparatives", ku: "Mezintir, biçûktir" } },
  u23: { title: { tr: "Kültür",         en: "Culture",        ku: "Çand" },
         subtitle: { tr: "Çand · Newroz, müzik, edebiyat", en: "Newroz, music, literature", ku: "Newroz, mûzîk, wêje" } },
  u24: { title: { tr: "Atasözleri",     en: "Proverbs",       ku: "Gotinên Pêşiyan" },
         subtitle: { tr: "Gotinên pêşiyan · halk bilgeliği", en: "Folk wisdom", ku: "Gewra gel" } },
};

// ====================================================================
//  Helper'lar
// ====================================================================

/** Section ID'sine göre çevrilmiş başlık + alt yazı döndürür. */
export function localizeSection<T extends { id: string; title: string; subtitle: string }>(
  s: T,
  lang: LangCode | null,
): T {
  const l = lang ?? "tr";
  const o = SECTION_I18N[s.id];
  if (!o) return s; // bilinmeyen ID → orijinal TR
  return { ...s, title: o.title[l], subtitle: o.subtitle[l] };
}

/** Unit ID'sine göre çevrilmiş başlık + alt yazı döndürür. */
export function localizeUnit<T extends { id: string; title: string; subtitle: string }>(
  u: T,
  lang: LangCode | null,
): T {
  const l = lang ?? "tr";
  const o = UNIT_I18N[u.id];
  if (!o) return u;
  return { ...u, title: o.title[l], subtitle: o.subtitle[l] };
}

// ====================================================================
//  Tab etiketleri (alt navigasyon)
// ====================================================================
export const TAB_LABELS: Record<LangCode, {
  learn: string; cartoons: string; practice: string; league: string; profile: string;
}> = {
  tr: { learn: "Öğren",  cartoons: "Çizgi",     practice: "Pratik", league: "Lig",    profile: "Profil" },
  en: { learn: "Learn",  cartoons: "Cartoons",  practice: "Practice", league: "League", profile: "Profile" },
  ku: { learn: "Fêrbûn", cartoons: "Karîkatur", practice: "Tatbîq",  league: "Lîg",    profile: "Profîl" },
};
