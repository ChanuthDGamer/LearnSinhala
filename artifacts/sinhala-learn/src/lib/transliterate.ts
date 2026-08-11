import { allVocabulary } from "@/data/vocabulary";
import { phrases, numbers } from "@/data/sinhala";

/* ── Phonetic Sinhala transliteration ─────────────────────────────
 * Converts romanized (singlish) input to Sinhala script.
 * 1. Word dictionary seeded from the app's vocabulary/flashcard data
 *    plus common conversational words.
 * 2. Generic greedy phonetic mapping for unlisted lowercase words.
 * 3. Matching is case-sensitive: capitals select retroflex/alternate
 *    letters (Sh → ෂ, D → ඩ, N → ණ, L → ළ). Capitalized words that
 *    cannot be fully mapped (likely proper nouns, e.g. "Chanuth")
 *    pass through unchanged.
 */

/* Consonants, longest key first when matching (case-sensitive) */
const CONSONANTS: [string, string][] = [
  ["ksha", "ක්‍ෂ"],
  ["chha", "ඡ"],
  ["ndh", "ඳ"],
  ["tth", "ත්ත"],
  ["chh", "ඡ"],
  ["Sh", "ෂ"],
  ["sh", "ශ"],
  ["th", "ත"],
  ["dh", "ධ"],
  ["bh", "භ"],
  ["ph", "ඵ"],
  ["kh", "ඛ"],
  ["gh", "ඝ"],
  ["jh", "ඣ"],
  ["ch", "ච"],
  ["ny", "ඤ"],
  ["ng", "ඟ"],
  ["nd", "ඳ"],
  ["mb", "ඹ"],
  ["Dha", "ඪ"],
  ["D", "ඩ"],
  ["N", "ණ"],
  ["L", "ළ"],
  ["k", "ක"],
  ["g", "ග"],
  ["j", "ජ"],
  ["t", "ට"],
  ["d", "ද"],
  ["n", "න"],
  ["p", "ප"],
  ["b", "බ"],
  ["m", "ම"],
  ["y", "ය"],
  ["r", "ර"],
  ["l", "ල"],
  ["v", "ව"],
  ["w", "ව"],
  ["s", "ස"],
  ["h", "හ"],
  ["f", "ෆ"],
  ["c", "ච"],
  ["z", "ස"],
];

/* Independent vowels (word start) and dependent vowel signs */
const VOWELS: [string, string, string][] = [
  // [roman, independent, dependent sign]
  ["aae", "ඈ", "ෑ"],
  ["aa", "ආ", "ා"],
  ["ae", "ඇ", "ැ"],
  ["au", "ඖ", "ෞ"],
  ["ai", "ඓ", "ෛ"],
  ["ii", "ඊ", "ී"],
  ["ee", "ඒ", "ේ"],
  ["uu", "ඌ", "ූ"],
  ["oo", "ඕ", "ෝ"],
  ["a", "අ", ""],
  ["i", "ඉ", "ි"],
  ["e", "එ", "ෙ"],
  ["u", "උ", "ු"],
  ["o", "ඔ", "ො"],
];

const HAL = "්";

/* Common conversational words & overrides not derivable phonetically */
const EXTRA_WORDS: Record<string, string> = {
  mama: "මම",
  mage: "මගේ",
  mata: "මට",
  oya: "ඔයා",
  oyata: "ඔයාට",
  oyaage: "ඔයාගේ",
  oyage: "ඔයාගේ",
  api: "අපි",
  apita: "අපිට",
  eya: "එයා",
  eyaa: "එයා",
  meka: "මේක",
  eka: "ඒක",
  mona: "මොන",
  mokadda: "මොකද්ද",
  mokada: "මොකද",
  kohomada: "කොහොමද",
  koheda: "කොහෙද",
  nama: "නම",
  hondai: "හොඳයි",
  hondin: "හොඳින්",
  honda: "හොඳ",
  nae: "නෑ",
  naeha: "නැහැ",
  naha: "නැහැ",
  ow: "ඔව්",
  owu: "ඔව්",
  hari: "හරි",
  godak: "ගොඩක්",
  daen: "දැන්",
  dan: "දැන්",
  innawa: "ඉන්නවා",
  inne: "ඉන්නේ",
  thiyenawa: "තියෙනවා",
  puluwan: "පුළුවන්",
  baha: "බැහැ",
  bae: "බෑ",
  ayubowan: "ආයුබෝවන්",
  aayubowan: "ආයුබෝවන්",
  isthuthi: "ස්තූතියි",
  sthuthi: "ස්තූතියි",
  bohoma: "බොහොම",
};

function stripPunct(w: string): { core: string; lead: string; trail: string } {
  const m = w.match(/^([^A-Za-z]*)([A-Za-z]*(?:[A-Za-z'][A-Za-z]*)*)([^A-Za-z]*)$/);
  if (!m) return { core: w, lead: "", trail: "" };
  return { lead: m[1], core: m[2], trail: m[3] };
}

/* Build dictionary from app data (single-word romanizations only) */
const DICT: Map<string, string> = (() => {
  const map = new Map<string, string>();
  const add = (roman: string, sinhala: string) => {
    const key = roman.toLowerCase().replace(/[?.!,]/g, "").trim();
    if (key && !key.includes(" ") && !map.has(key)) {
      map.set(key, sinhala.replace(/[?.!,]/g, "").trim());
    }
  };
  for (const item of allVocabulary) add(item.romanization, item.sinhala);
  for (const item of [...phrases, ...numbers]) add(item.romanization, item.sinhala);
  for (const [k, v] of Object.entries(EXTRA_WORDS)) {
    map.set(k, v); // overrides win
  }
  return map;
})();

/* Generic greedy phonetic conversion; returns null if unmappable */
function phoneticWord(word: string): string | null {
  let out = "";
  let i = 0;
  let prevWasConsonant = false;

  while (i < word.length) {
    // try vowels first when at word start or after a vowel; after a
    // consonant, a vowel becomes a dependent sign
    let matched = false;

    // consonant match (longest first, case-sensitive)
    for (const [rom, sin] of CONSONANTS) {
      if (word.startsWith(rom, i)) {
        if (prevWasConsonant) out += HAL; // previous consonant had no vowel
        out += sin;
        prevWasConsonant = true;
        i += rom.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    for (const [rom, indep, dep] of VOWELS) {
      if (word.startsWith(rom, i)) {
        out += prevWasConsonant ? dep : indep;
        prevWasConsonant = false;
        i += rom.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    return null; // unmappable character
  }

  if (prevWasConsonant) out += HAL; // trailing consonant
  return out;
}

/** Convert a single romanized word to Sinhala. Returns original if no mapping. */
export function transliterateWord(word: string): string {
  const { lead, core, trail } = stripPunct(word);
  if (!core) return word;
  if (/[\u0D80-\u0DFF]/.test(word)) return word; // already Sinhala

  const dictHit = DICT.get(core.toLowerCase());
  if (dictHit) return lead + dictHit + trail;

  // Case-sensitive phonetic conversion; unmappable words (e.g. proper
  // nouns with capitals that have no mapping) pass through as typed
  const phonetic = phoneticWord(core);
  return phonetic ? lead + phonetic + trail : word;
}

/**
 * Convert romanized text to Sinhala word-by-word.
 * When `finalize` is false, the trailing in-progress word (no delimiter
 * after it yet) is left as typed so live typing feels natural.
 */
export function transliterateText(text: string, finalize = true): string {
  const parts = text.split(/(\s+)/); // keep whitespace separators
  // find last non-whitespace part index
  let lastWordIdx = -1;
  for (let i = parts.length - 1; i >= 0; i--) {
    if (parts[i] && !/^\s+$/.test(parts[i])) {
      lastWordIdx = i;
      break;
    }
  }
  const endsWithDelimiter = /\s$/.test(text);

  return parts
    .map((part, idx) => {
      if (!part || /^\s+$/.test(part)) return part;
      if (!finalize && idx === lastWordIdx && !endsWithDelimiter) return part;
      return transliterateWord(part);
    })
    .join("");
}
