/**
 * YERLEŞTİRME SINAVI (Placement Test) — v3
 *
 * 12 soru, her soru 3 şıklı.
 *   • Q1-3   → A1 (selamlaşma, sayı, basit zamir)
 *   • Q4-6   → A2 (possessive, present-tense fiil, basit cümle)
 *   • Q7-9   → B1 (geçmiş zaman + selamlaşma diyalog + sayı toplama)
 *   • Q10-12 → B2 (gelecek zaman, şart kipi, kelime anlamı)
 *
 * Skor → CEFR seviyesi:
 *   0-2   → A1 sıfırdan başla
 *   3-5   → A1 ileri
 *   6-8   → A2
 *   9-10  → B1
 *   11-12 → B2
 */

export type PtChoice = { kuOrTr: string; correct: boolean };

export type PtQuestion = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  prompt: string;
  promptLang: "tr" | "ku";
  choices: PtChoice[];
  hint?: string;
};

export const PLACEMENT_TEST: PtQuestion[] = [
  // === A1 Başlangıç (3 soru) ===
  {
    id: "p1", level: "A1",
    promptLang: "tr", prompt: "Merhaba (Kürtçe)?",
    choices: [
      { kuOrTr: "Silav",   correct: true },
      { kuOrTr: "Spas",    correct: false },
      { kuOrTr: "Roj baş", correct: false },
    ],
    hint: "'Silav' = Merhaba, 'Spas' = Teşekkür, 'Roj baş' = Günaydın",
  },
  {
    id: "p2", level: "A1",
    promptLang: "ku", prompt: "Pênc",
    choices: [
      { kuOrTr: "Beş",   correct: true },
      { kuOrTr: "Üç",    correct: false },
      { kuOrTr: "Yedi",  correct: false },
    ],
  },
  {
    id: "p3", level: "A1",
    promptLang: "tr", prompt: "Ben (Kürtçe)?",
    choices: [
      { kuOrTr: "Ez",  correct: true },
      { kuOrTr: "Tu",  correct: false },
      { kuOrTr: "Em",  correct: false },
    ],
    hint: "Ez=Ben, Tu=Sen, Ew=O, Em=Biz",
  },

  // === A2 Temel (3 soru) ===
  {
    id: "p4", level: "A2",
    promptLang: "tr", prompt: "Annem (Kürtçe)?",
    choices: [
      { kuOrTr: "Dayika min", correct: true },
      { kuOrTr: "Bavê min",   correct: false },
      { kuOrTr: "Dayik",      correct: false },
    ],
    hint: "Dişil isimde sahiplik için '-a min' eki: dayik+a min = annem",
  },
  {
    id: "p5", level: "A2",
    promptLang: "ku", prompt: "Ez nan dixwim.",
    choices: [
      { kuOrTr: "Ben ekmek yiyorum.", correct: true },
      { kuOrTr: "Sen ekmek yiyorsun.", correct: false },
      { kuOrTr: "Ben su içiyorum.",   correct: false },
    ],
    hint: "'dixwim' = (ben) yiyorum (Ez ile birlikte)",
  },
  {
    id: "p6", level: "A2",
    promptLang: "tr", prompt: "Bugün hava sıcak (Kürtçe)?",
    choices: [
      { kuOrTr: "Îro hewa germ e.",  correct: true },
      { kuOrTr: "Duh hewa sar bû.",  correct: false },
      { kuOrTr: "Sibe hewa baş e.",  correct: false },
    ],
  },

  // === B1 Orta (3 soru) ===
  {
    id: "p7", level: "B1",
    promptLang: "ku", prompt: "Duh ez çûm bajar.",
    choices: [
      { kuOrTr: "Dün şehre gittim.",       correct: true },
      { kuOrTr: "Yarın şehre gideceğim.", correct: false },
      { kuOrTr: "Bugün şehirdeyim.",       correct: false },
    ],
    hint: "'çûm' = gittim (geçmiş zaman -m eki), 'duh' = dün",
  },
  // YENİ Q8 — Selamlaşma diyalog (kullanıcı isteği)
  {
    id: "p8", level: "B1",
    promptLang: "tr", prompt: "Merhaba. Nasılsın?",
    choices: [
      { kuOrTr: "Silav. Tu çawa yî?",   correct: true },
      { kuOrTr: "Rojbaş. Ez birçî me.", correct: false },
      { kuOrTr: "Dem baş. Xatirê we.",  correct: false },
    ],
    hint: "'Silav' = Merhaba, 'Tu çawa yî?' = Nasılsın?",
  },
  // YENİ Q9 — Sayı toplama (kullanıcı isteği): 25 + 70 + 4 = 99
  {
    id: "p9", level: "B1",
    promptLang: "ku", prompt: "Bîst û pênc kom heftê û çar?",
    choices: [
      { kuOrTr: "Not û neh",   correct: true },
      { kuOrTr: "Şêst û pênc", correct: false },
      { kuOrTr: "Sed",         correct: false },
    ],
    hint: "Bîst û pênc = 25, heftê û çar = 74. 25+74 = 99 = Not û neh.",
  },

  // === B2 Üst-Orta (3 soru) ===
  {
    id: "p10", level: "B2",
    promptLang: "tr", prompt: "Yarın geleceğim (Kürtçe)?",
    choices: [
      { kuOrTr: "Sibe ez ê bêm.", correct: true },
      { kuOrTr: "Sibe ez hatim.", correct: false },
      { kuOrTr: "Duh ez ê bêm.",  correct: false },
    ],
    hint: "Gelecek zaman: 'Ez ê' + present-stem. 'bêm' = geleyim (subjunctive)",
  },
  {
    id: "p11", level: "B2",
    promptLang: "ku", prompt: "Eger baran bibare, ez nayêm.",
    choices: [
      { kuOrTr: "Eğer yağmur yağarsa, gelmem.", correct: true },
      { kuOrTr: "Yağmur yağdı, gelmedim.",      correct: false },
      { kuOrTr: "Yağmur yağarsa geleceğim.",    correct: false },
    ],
    hint: "'Eger' = Eğer, 'bibare' = yağarsa (subjunctive), 'nayêm' = gelmem",
  },
  // YENİ Q12 (son soru) — Kelime anlamı (kullanıcı isteği: Karker)
  {
    id: "p12", level: "B2",
    promptLang: "tr", prompt: "'Karker' ne demek?",
    choices: [
      { kuOrTr: "İşçi",  correct: true },
      { kuOrTr: "Çiftçi", correct: false },
      { kuOrTr: "Doktor", correct: false },
    ],
    hint: "Karker = çalışan, işçi (kar = iş, -ker = yapan)",
  },
];

// =====================================================================
//  SKORLAMA: 4 seviyeye dağılım
// =====================================================================

export type PlacementResult = {
  score: number;
  total: number;
  cefr: "A1" | "A2" | "B1" | "B2";
  startMessage: string;
  startMessageEn: string;
  startMessageKu: string;
  /**
   * Tamamlanmış işaretlenecek section ID'leri.
   * "s1"=A1, "s2"=A2, "s3"=B1, "s4"=B2.
   * Yeni ünite eklenince fragile prefix listesi yerine sağlam.
   */
  prefilledSections: string[];
};

export function computePlacement(score: number, total: number): PlacementResult {
  // 11-12 → B2: A1+A2+B1 hepsi atlanır, B2'den başla
  if (score >= 11) {
    return {
      score, total,
      cefr: "B2",
      startMessage: "Etkileyici! B2 (Üst-Orta) seviyeden başlayabilirsin.",
      startMessageEn: "Impressive! You can start from B2 (Upper-Intermediate).",
      startMessageKu: "Karekî baş! Tu dikarî ji asta B2 dest pê bikî.",
      prefilledSections: ["s1", "s2", "s3"],
    };
  }
  // 9-10 → B1: A1+A2 atlanır, B1'den başla
  if (score >= 9) {
    return {
      score, total,
      cefr: "B1",
      startMessage: "Mükemmel! B1 (Orta) seviyeden başlayabilirsin.",
      startMessageEn: "Excellent! You can start from B1 (Intermediate).",
      startMessageKu: "Bêkêmasî! Tu dikarî ji asta B1 dest pê bikî.",
      prefilledSections: ["s1", "s2"],
    };
  }
  // 6-8 → A2: A1 atlanır
  if (score >= 6) {
    return {
      score, total,
      cefr: "A2",
      startMessage: "İyi gidiyorsun. A2 (Temel) seviyeden devam et.",
      startMessageEn: "Nice work. You can continue from A2 (Elementary).",
      startMessageKu: "Baş diçî. Tu dikarî ji asta A2 berdewam bikî.",
      prefilledSections: ["s1"],
    };
  }
  // 3-5 → A1 ileri: hiçbir section tam, ama yarıdan başla (path screen halleder)
  // Şimdilik hiç işaretleme yapmıyoruz — kullanıcı path'te görür
  if (score >= 3) {
    return {
      score, total,
      cefr: "A1",
      startMessage: "Temellerin var. A1'den dikkatlice ilerle.",
      startMessageEn: "You have the basics. Move through A1 carefully.",
      startMessageKu: "Bingehên te hene. Bi xwe-baweriyê di A1 de berdewam bike.",
      prefilledSections: [],
    };
  }
  // 0-2 → A1 sıfırdan
  return {
    score, total,
    cefr: "A1",
    startMessage: "Sıfırdan güzel bir yolculuk başlıyor!",
    startMessageEn: "Starting fresh from the beginning!",
    startMessageKu: "Ji destpêkê rêwîtiyek xweş dest pê dike!",
    prefilledSections: [],
  };
}

/**
 * Section ID listesinden o section'lardaki tüm lesson ID'lerini çek.
 * Yeni ünite eklenince otomatik dahil — prefix listesi gibi fragile değil.
 */
export function lessonsInSections(
  sectionIds: string[],
  sections: { id: string; units: { lessons: { id: string }[] }[] }[],
): string[] {
  if (sectionIds.length === 0) return [];
  const out: string[] = [];
  for (const sec of sections) {
    if (!sectionIds.includes(sec.id)) continue;
    for (const u of sec.units) {
      for (const l of u.lessons) {
        out.push(l.id);
      }
    }
  }
  return out;
}
