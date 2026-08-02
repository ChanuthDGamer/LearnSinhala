export type VocabItem = {
  id: string;
  english: string;
  sinhala: string;
  romanization: string;
  category: string;
};

export const vocabularyCategories: Record<string, VocabItem[]> = {
  Greetings: [
    { id: "g-1", english: "hello", sinhala: "ආයුබෝවන්", romanization: "Aayubowan", category: "Greetings" },
    { id: "g-2", english: "thank you", sinhala: "ස්තූතියි", romanization: "Sthoothui", category: "Greetings" },
    { id: "g-3", english: "yes", sinhala: "ඔව්", romanization: "Ow", category: "Greetings" },
    { id: "g-4", english: "no", sinhala: "නැහැ", romanization: "Naeha", category: "Greetings" },
    { id: "g-5", english: "goodbye", sinhala: "ගිහිල්ල එන්නම්", romanization: "Gihilla ennam", category: "Greetings" },
    { id: "g-6", english: "please", sinhala: "කරුණාකර", romanization: "Karunaakara", category: "Greetings" },
    { id: "g-7", english: "sorry", sinhala: "සමාවෙන්න", romanization: "Samaawenna", category: "Greetings" },
    { id: "g-8", english: "good morning", sinhala: "සුභ උදෑසනක්", romanization: "Subha udaesanak", category: "Greetings" },
    { id: "g-9", english: "good night", sinhala: "සුභ රාත්‍රියක්", romanization: "Subha raathriyak", category: "Greetings" },
    { id: "g-10", english: "how are you", sinhala: "කොහොමද?", romanization: "Kohomada?", category: "Greetings" },
    { id: "g-11", english: "i am fine", sinhala: "හොඳයි", romanization: "Hondai", category: "Greetings" },
    { id: "g-12", english: "welcome", sinhala: "ඇතුළු වන්න", romanization: "Aethuluv vanna", category: "Greetings" },
  ],
  Family: [
    { id: "f-1", english: "mother", sinhala: "අම්මා", romanization: "Amma", category: "Family" },
    { id: "f-2", english: "father", sinhala: "තාත්තා", romanization: "Thaaththa", category: "Family" },
    { id: "f-3", english: "sister", sinhala: "අක්කා", romanization: "Akka", category: "Family" },
    { id: "f-4", english: "brother", sinhala: "අයියා", romanization: "Ayya", category: "Family" },
    { id: "f-5", english: "grandmother", sinhala: "ආච්චි", romanization: "Aachchi", category: "Family" },
    { id: "f-6", english: "grandfather", sinhala: "සීයා", romanization: "Seeyaa", category: "Family" },
    { id: "f-7", english: "son", sinhala: "පුතා", romanization: "Puthaa", category: "Family" },
    { id: "f-8", english: "daughter", sinhala: "දුව", romanization: "Duwa", category: "Family" },
    { id: "f-9", english: "friend", sinhala: "යාළුවා", romanization: "Yaaluwaa", category: "Family" },
    { id: "f-10", english: "husband", sinhala: "ස්වාමියා", romanization: "Swaameeyaa", category: "Family" },
    { id: "f-11", english: "wife", sinhala: "බිරිඳ", romanization: "Birinda", category: "Family" },
    { id: "f-12", english: "child", sinhala: "දරුවා", romanization: "Daruwaa", category: "Family" },
    { id: "f-13", english: "uncle", sinhala: "මාමා", romanization: "Maamaa", category: "Family" },
    { id: "f-14", english: "aunt", sinhala: "නැන්දා", romanization: "Naendaa", category: "Family" },
  ],
  Food: [
    { id: "fd-1", english: "rice", sinhala: "බත්", romanization: "Bath", category: "Food" },
    { id: "fd-2", english: "water", sinhala: "වතුර", romanization: "Vathura", category: "Food" },
    { id: "fd-3", english: "milk", sinhala: "කිරි", romanization: "Kiri", category: "Food" },
    { id: "fd-4", english: "bread", sinhala: "පාන්", romanization: "Paan", category: "Food" },
    { id: "fd-5", english: "egg", sinhala: "බිත්තර", romanization: "Biththara", category: "Food" },
    { id: "fd-6", english: "fish", sinhala: "මාළු", romanization: "Maalu", category: "Food" },
    { id: "fd-7", english: "chicken", sinhala: "කුකුළු මස්", romanization: "Kukulu mas", category: "Food" },
    { id: "fd-8", english: "vegetables", sinhala: "එළවළු", romanization: "Elavalu", category: "Food" },
    { id: "fd-9", english: "fruit", sinhala: "පලතුරු", romanization: "Palathuru", category: "Food" },
    { id: "fd-10", english: "tea", sinhala: "තේ", romanization: "The", category: "Food" },
    { id: "fd-11", english: "sugar", sinhala: "සීනි", romanization: "Seeni", category: "Food" },
    { id: "fd-12", english: "salt", sinhala: "ලුණු", romanization: "Lunu", category: "Food" },
    { id: "fd-13", english: "oil", sinhala: "තෙල්", romanization: "Thel", category: "Food" },
    { id: "fd-14", english: "mango", sinhala: "අඹ", romanization: "Amba", category: "Food" },
    { id: "fd-15", english: "banana", sinhala: "කෙසෙල්", romanization: "Kesel", category: "Food" },
    { id: "fd-16", english: "coconut", sinhala: "පොල්", romanization: "Pol", category: "Food" },
    { id: "fd-17", english: "curry", sinhala: "කරිය", romanization: "Kariya", category: "Food" },
    { id: "fd-18", english: "soup", sinhala: "හොද්ද", romanization: "Hodda", category: "Food" },
  ],
  Animals: [
    { id: "a-1", english: "dog", sinhala: "බල්ලා", romanization: "Ballaa", category: "Animals" },
    { id: "a-2", english: "cat", sinhala: "පූසා", romanization: "Pusaa", category: "Animals" },
    { id: "a-3", english: "elephant", sinhala: "ඇතා", romanization: "Aethaa", category: "Animals" },
    { id: "a-4", english: "lion", sinhala: "සිංහයා", romanization: "Sinhayaa", category: "Animals" },
    { id: "a-5", english: "bird", sinhala: "කුරුල්ලා", romanization: "Kurullaa", category: "Animals" },
    { id: "a-6", english: "monkey", sinhala: "වඳුරා", romanization: "Wanduraa", category: "Animals" },
    { id: "a-7", english: "cow", sinhala: "ගවයා", romanization: "Gavayaa", category: "Animals" },
    { id: "a-8", english: "horse", sinhala: "අශ්වයා", romanization: "Ashwayaa", category: "Animals" },
    { id: "a-9", english: "snake", sinhala: "සර්පයා", romanization: "Sarpayaa", category: "Animals" },
    { id: "a-10", english: "rabbit", sinhala: "හාවා", romanization: "Haawaa", category: "Animals" },
    { id: "a-11", english: "deer", sinhala: "මුවා", romanization: "Muwaa", category: "Animals" },
    { id: "a-12", english: "tiger", sinhala: "දිවියා", romanization: "Diwiyaa", category: "Animals" },
    { id: "a-13", english: "peacock", sinhala: "මොනරා", romanization: "Monaraa", category: "Animals" },
    { id: "a-14", english: "fish (animal)", sinhala: "මාළු", romanization: "Maalu", category: "Animals" },
    { id: "a-15", english: "butterfly", sinhala: "සමනලයා", romanization: "Samanalaayaa", category: "Animals" },
  ],
  Colors: [
    { id: "col-1", english: "red", sinhala: "රතු", romanization: "Rathu", category: "Colors" },
    { id: "col-2", english: "blue", sinhala: "නිල්", romanization: "Nil", category: "Colors" },
    { id: "col-3", english: "green", sinhala: "කොළ", romanization: "Kola", category: "Colors" },
    { id: "col-4", english: "yellow", sinhala: "කහ", romanization: "Kaha", category: "Colors" },
    { id: "col-5", english: "white", sinhala: "සුදු", romanization: "Sudu", category: "Colors" },
    { id: "col-6", english: "black", sinhala: "කළු", romanization: "Kalu", category: "Colors" },
    { id: "col-7", english: "orange", sinhala: "තැඹිලි", romanization: "Thembili", category: "Colors" },
    { id: "col-8", english: "purple", sinhala: "දම්", romanization: "Dam", category: "Colors" },
    { id: "col-9", english: "pink", sinhala: "රෝස", romanization: "Rosa", category: "Colors" },
    { id: "col-10", english: "brown", sinhala: "දුඹුරු", romanization: "Dumburu", category: "Colors" },
    { id: "col-11", english: "gold", sinhala: "රන් පාට", romanization: "Ran paata", category: "Colors" },
    { id: "col-12", english: "silver", sinhala: "රිදී", romanization: "Ridee", category: "Colors" },
  ],
  Body: [
    { id: "b-1", english: "head", sinhala: "හිස", romanization: "Hisa", category: "Body" },
    { id: "b-2", english: "eye", sinhala: "ඇස", romanization: "Aesa", category: "Body" },
    { id: "b-3", english: "nose", sinhala: "නාසය", romanization: "Naasaya", category: "Body" },
    { id: "b-4", english: "mouth", sinhala: "කට", romanization: "Kata", category: "Body" },
    { id: "b-5", english: "ear", sinhala: "කන", romanization: "Kana", category: "Body" },
    { id: "b-6", english: "hand", sinhala: "අත", romanization: "Atha", category: "Body" },
    { id: "b-7", english: "foot", sinhala: "පය", romanization: "Paya", category: "Body" },
    { id: "b-8", english: "heart", sinhala: "හදවත", romanization: "Hadawatha", category: "Body" },
    { id: "b-9", english: "stomach", sinhala: "බඩ", romanization: "Bada", category: "Body" },
    { id: "b-10", english: "back", sinhala: "පිට", romanization: "Pita", category: "Body" },
    { id: "b-11", english: "teeth", sinhala: "දත්", romanization: "Dath", category: "Body" },
    { id: "b-12", english: "hair", sinhala: "කෙස්", romanization: "Kes", category: "Body" },
    { id: "b-13", english: "face", sinhala: "මුහුණ", romanization: "Muhuna", category: "Body" },
    { id: "b-14", english: "neck", sinhala: "බෙල්ල", romanization: "Bella", category: "Body" },
  ],
  Nature: [
    { id: "nat-1", english: "sun", sinhala: "හිරු", romanization: "Hiru", category: "Nature" },
    { id: "nat-2", english: "moon", sinhala: "හඳ", romanization: "Handa", category: "Nature" },
    { id: "nat-3", english: "star", sinhala: "තාරකාව", romanization: "Thaarakaawa", category: "Nature" },
    { id: "nat-4", english: "rain", sinhala: "වැස්ස", romanization: "Waessa", category: "Nature" },
    { id: "nat-5", english: "wind", sinhala: "සුළං", romanization: "Sulang", category: "Nature" },
    { id: "nat-6", english: "fire", sinhala: "ගිනි", romanization: "Gini", category: "Nature" },
    { id: "nat-7", english: "tree", sinhala: "ගස", romanization: "Gasa", category: "Nature" },
    { id: "nat-8", english: "flower", sinhala: "මල", romanization: "Mala", category: "Nature" },
    { id: "nat-9", english: "mountain", sinhala: "කන්ද", romanization: "Kanda", category: "Nature" },
    { id: "nat-10", english: "river", sinhala: "ගඟ", romanization: "Ganga", category: "Nature" },
    { id: "nat-11", english: "sea", sinhala: "මුහුද", romanization: "Muhuda", category: "Nature" },
    { id: "nat-12", english: "cloud", sinhala: "වළා", romanization: "Walaa", category: "Nature" },
    { id: "nat-13", english: "earth", sinhala: "පොළව", romanization: "Polawa", category: "Nature" },
    { id: "nat-14", english: "sky", sinhala: "අහස", romanization: "Ahasa", category: "Nature" },
    { id: "nat-15", english: "stone", sinhala: "ගල", romanization: "Gala", category: "Nature" },
  ],
  Time: [
    { id: "t-1", english: "today", sinhala: "අද", romanization: "Ada", category: "Time" },
    { id: "t-2", english: "tomorrow", sinhala: "හෙට", romanization: "Heta", category: "Time" },
    { id: "t-3", english: "yesterday", sinhala: "ඊයේ", romanization: "Eeyee", category: "Time" },
    { id: "t-4", english: "morning", sinhala: "උදේ", romanization: "Udae", category: "Time" },
    { id: "t-5", english: "night", sinhala: "රාත්‍රිය", romanization: "Raathriya", category: "Time" },
    { id: "t-6", english: "hour", sinhala: "පැය", romanization: "Paeya", category: "Time" },
    { id: "t-7", english: "minute", sinhala: "මිනිත්තුව", romanization: "Miniththuwa", category: "Time" },
    { id: "t-8", english: "week", sinhala: "සතිය", romanization: "Sathiya", category: "Time" },
    { id: "t-9", english: "month", sinhala: "මාසය", romanization: "Maasaya", category: "Time" },
    { id: "t-10", english: "year", sinhala: "අවුරුද්ද", romanization: "Awuruda", category: "Time" },
    { id: "t-11", english: "now", sinhala: "දැන්", romanization: "Daen", category: "Time" },
    { id: "t-12", english: "later", sinhala: "පසුව", romanization: "Pasuwa", category: "Time" },
    { id: "t-13", english: "afternoon", sinhala: "දහවල්", romanization: "Dahawala", category: "Time" },
    { id: "t-14", english: "evening", sinhala: "සවස", romanization: "Sawasa", category: "Time" },
  ],
  Places: [
    { id: "pl-1", english: "school", sinhala: "පාසල", romanization: "Paasala", category: "Places" },
    { id: "pl-2", english: "hospital", sinhala: "රෝහල", romanization: "Rohala", category: "Places" },
    { id: "pl-3", english: "market", sinhala: "පොළ", romanization: "Pola", category: "Places" },
    { id: "pl-4", english: "temple", sinhala: "පන්සල", romanization: "Pansala", category: "Places" },
    { id: "pl-5", english: "home", sinhala: "ගෙදර", romanization: "Gedara", category: "Places" },
    { id: "pl-6", english: "city", sinhala: "නගරය", romanization: "Nagaraya", category: "Places" },
    { id: "pl-7", english: "road", sinhala: "පාර", romanization: "Paara", category: "Places" },
    { id: "pl-8", english: "beach", sinhala: "වෙරළ", romanization: "Werala", category: "Places" },
    { id: "pl-9", english: "park", sinhala: "උද්‍යානය", romanization: "Udyaanaya", category: "Places" },
    { id: "pl-10", english: "shop", sinhala: "කඩේ", romanization: "Kadae", category: "Places" },
    { id: "pl-11", english: "bank", sinhala: "බැංකුව", romanization: "Baenkuwa", category: "Places" },
    { id: "pl-12", english: "restaurant", sinhala: "ආපනශාලාව", romanization: "Aapanashaalaawa", category: "Places" },
    { id: "pl-13", english: "airport", sinhala: "ගුවන් තොටුපළ", romanization: "Guwan thotupala", category: "Places" },
  ],
  Emotions: [
    { id: "em-1", english: "happy", sinhala: "සතුටු", romanization: "Sathutu", category: "Emotions" },
    { id: "em-2", english: "sad", sinhala: "දුක්", romanization: "Duk", category: "Emotions" },
    { id: "em-3", english: "angry", sinhala: "තරහ", romanization: "Taraha", category: "Emotions" },
    { id: "em-4", english: "afraid", sinhala: "බිය", romanization: "Biya", category: "Emotions" },
    { id: "em-5", english: "love", sinhala: "ආදරය", romanization: "Aadaraya", category: "Emotions" },
    { id: "em-6", english: "tired", sinhala: "වෙහෙසී", romanization: "Wehesi", category: "Emotions" },
    { id: "em-7", english: "surprised", sinhala: "පුදුමයි", romanization: "Pudumui", category: "Emotions" },
    { id: "em-8", english: "excited", sinhala: "ප්‍රීතිමත්", romanization: "Preethimath", category: "Emotions" },
    { id: "em-9", english: "lonely", sinhala: "තනිකමක්", romanization: "Thanikamak", category: "Emotions" },
    { id: "em-10", english: "proud", sinhala: "ආඩම්බර", romanization: "Aadambara", category: "Emotions" },
  ],
  Verbs: [
    { id: "vb-1", english: "eat", sinhala: "කනවා", romanization: "Kanawa", category: "Verbs" },
    { id: "vb-2", english: "drink", sinhala: "බොනවා", romanization: "Bonawa", category: "Verbs" },
    { id: "vb-3", english: "go", sinhala: "යනවා", romanization: "Yanawa", category: "Verbs" },
    { id: "vb-4", english: "come", sinhala: "එනවා", romanization: "Enawa", category: "Verbs" },
    { id: "vb-5", english: "see", sinhala: "දකිනවා", romanization: "Dakinawa", category: "Verbs" },
    { id: "vb-6", english: "speak", sinhala: "කතා කරනවා", romanization: "Katha karanawa", category: "Verbs" },
    { id: "vb-7", english: "learn", sinhala: "ඉගෙනගනිනවා", romanization: "Igenagannawa", category: "Verbs" },
    { id: "vb-8", english: "work", sinhala: "වැඩ කරනවා", romanization: "Waeda karanawa", category: "Verbs" },
    { id: "vb-9", english: "sleep", sinhala: "නිදාගනවා", romanization: "Nidaaganawa", category: "Verbs" },
    { id: "vb-10", english: "read", sinhala: "කියවනවා", romanization: "Kiyawanawa", category: "Verbs" },
    { id: "vb-11", english: "write", sinhala: "ලියනවා", romanization: "Liyanawa", category: "Verbs" },
    { id: "vb-12", english: "buy", sinhala: "ගන්නවා", romanization: "Gannawa", category: "Verbs" },
    { id: "vb-13", english: "give", sinhala: "දෙනවා", romanization: "Denawa", category: "Verbs" },
    { id: "vb-14", english: "take", sinhala: "අරගන්නවා", romanization: "Aragannawa", category: "Verbs" },
    { id: "vb-15", english: "run", sinhala: "දුවනවා", romanization: "Duwanawa", category: "Verbs" },
    { id: "vb-16", english: "walk", sinhala: "ඇවිදිනවා", romanization: "Aewidinawa", category: "Verbs" },
    { id: "vb-17", english: "sit", sinhala: "හිඳිනවා", romanization: "Hindinawa", category: "Verbs" },
    { id: "vb-18", english: "stand", sinhala: "නැගිටිනවා", romanization: "Naegitinawa", category: "Verbs" },
  ],
};

// Flat list of all vocabulary words
export const allVocabulary: VocabItem[] = Object.values(vocabularyCategories).flat();

// Build a lookup map for fast translation: english (lowercase) -> VocabItem
export const englishToSinhala = new Map<string, VocabItem>(
  allVocabulary.map((item) => [item.english.toLowerCase(), item])
);

// Build a lookup for Sinhala -> english
export const sinhalaToEnglish = new Map<string, VocabItem>(
  allVocabulary.map((item) => [item.sinhala, item])
);

export function translate(query: string): VocabItem | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return englishToSinhala.get(q) ?? null;
}

export function searchVocab(query: string): VocabItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allVocabulary.filter(
    (item) =>
      item.english.toLowerCase().includes(q) ||
      item.sinhala.includes(q) ||
      item.romanization.toLowerCase().includes(q)
  );
}
