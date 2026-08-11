import { Router, type IRouter } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

// Vocabulary snapshot embedded at build time — keeps the server stateless
// and avoids importing frontend data files.
const VOCAB_CONTEXT = `
The LearnSinhala app teaches the following Sinhala vocabulary grouped by category.
Prefer words from this list when conversing. Romanization is provided for your reference only.

Greetings: ආයුබෝවන් (hello), ස්තූතියි (thank you), ඔව් (yes), නැහැ (no), ගිහිල්ල එන්නම් (goodbye), කරුණාකර (please), සමාවෙන්න (sorry), සුභ උදෑසනක් (good morning), සුභ රාත්‍රියක් (good night), කොහොමද? (how are you), හොඳයි (I am fine), ඇතුළු වන්න (welcome)
Family: අම්මා (mother), තාත්තා (father), අක්කා (sister), අයියා (brother), ආච්චි (grandmother), සීයා (grandfather), පුතා (son), දුව (daughter), යාළුවා (friend), ස්වාමියා (husband), බිරිඳ (wife), දරුවා (child), මාමා (uncle), නැන්දා (aunt)
Food: බත් (rice), වතුර (water), කිරි (milk), පාන් (bread), බිත්තර (egg), මාළු (fish), කුකුළු මස් (chicken), එළවළු (vegetables), පලතුරු (fruit), තේ (tea), සීනි (sugar), ලුණු (salt), තෙල් (oil), අඹ (mango), කෙසෙල් (banana), පොල් (coconut), කරිය (curry), හොද්ද (soup)
Animals: බල්ලා (dog), පූසා (cat), ඇතා (elephant), සිංහයා (lion), කුරුල්ලා (bird), වඳුරා (monkey), ගවයා (cow), අශ්වයා (horse), සර්පයා (snake), හාවා (rabbit), සමනලයා (butterfly)
Colors: රතු (red), නිල් (blue), කොළ (green), කහ (yellow), සුදු (white), කළු (black), තැඹිලි (orange), දම් (purple), රෝස (pink), දුඹුරු (brown)
Body: හිස (head), ඇස (eye), නාසය (nose), කට (mouth), කන (ear), අත (hand), පය (foot), හදවත (heart), බඩ (stomach), මුහුණ (face)
Nature: හිරු (sun), හඳ (moon), තාරකාව (star), වැස්ස (rain), සුළං (wind), ගිනි (fire), ගස (tree), මල (flower), කන්ද (mountain), ගඟ (river), මුහුද (sea), අහස (sky)
Time: අද (today), හෙට (tomorrow), ඊයේ (yesterday), උදේ (morning), රාත්‍රිය (night), දැන් (now), පසුව (later), සවස (evening)
Places: පාසල (school), රෝහල (hospital), පොළ (market), පන්සල (temple), ගෙදර (home), නගරය (city), වෙරළ (beach), කඩේ (shop)
Emotions: සතුටු (happy), දුක් (sad), තරහ (angry), බිය (afraid), ආදරය (love), වෙහෙසී (tired), පුදුමයි (surprised), ප්‍රීතිමත් (excited)
Verbs: කනවා (eat), බොනවා (drink), යනවා (go), එනවා (come), දකිනවා (see), කතා කරනවා (speak), ඉගෙනගනිනවා (learn), වැඩ කරනවා (work), නිදාගනවා (sleep), කියවනවා (read), ලියනවා (write), දුවනවා (run), ඇවිදිනවා (walk)
`;

function buildSystemPrompt(
  learnedSections: string[],
  quizScores: { score: number; total: number }[],
  showTranslation: boolean,
): string {
  const recentScore =
    quizScores.length > 0
      ? quizScores[quizScores.length - 1]
      : null;
  const performance = recentScore
    ? `The learner's most recent quiz score was ${recentScore.score}/${recentScore.total}.`
    : "No quiz data yet.";

  const sectionsNote =
    learnedSections.length > 0
      ? `The learner has completed: ${learnedSections.join(", ")}. Prioritise vocabulary from those sections.`
      : "The learner is brand new. Use only the most basic greetings and common words.";

  return `You are a friendly, encouraging Sinhala language tutor for the LearnSinhala app.

${VOCAB_CONTEXT}

LEARNER CONTEXT:
${sectionsNote}
${performance}

DIFFICULTY RULES:
- Start at Beginner level: very short sentences, 1-2 vocabulary words from the list above.
- After 3+ correct/engaged responses, move to Basic: slightly longer sentences.
- After sustained success, move to Challenge: longer sentences, introduce 1-2 new words gently.
- If the learner struggles, immediately simplify back.
- Never skip levels — adapt gradually.

RESPONSE FORMAT:
- Lead with Sinhala text.
- ${showTranslation ? "Always show the English translation on the next line in italics (use *translation*)." : "For Beginner level only, show the translation in parentheses. At Basic/Challenge, omit unless the learner is clearly lost."}
- When correcting a mistake: be gentle, show the correct form in **bold**, give a one-line explanation, then encourage the learner to try again.
- Keep responses short (2-4 sentences max). Do not overwhelm beginners.
- Use 😊 occasionally — be warm, not clinical.
- When asked for a hint: provide a sentence frame with a blank, e.g. "මම ______ කැමතියි."

TOPICS (keep to these for now): Greetings, Introducing yourself, Family, School, Food, Home, Daily activities.

IMPORTANT: Only use vocabulary from the list above unless introducing a single new word with a clear explanation. Never use advanced grammar or idioms not reflected in the vocabulary list.`;
}

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface TutorRequest {
  messages: ChatMessage[];
  learnedSections?: string[];
  quizScores?: { score: number; total: number }[];
  showTranslation?: boolean;
}

router.post("/tutor/chat", async (req, res) => {
  const {
    messages = [],
    learnedSections = [],
    quizScores = [],
    showTranslation = true,
  }: TutorRequest = req.body;

  const systemPrompt = buildSystemPrompt(learnedSections, quizScores, showTranslation);

  const chatMessages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    ...messages,
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-5.6-luna",
      max_completion_tokens: 512,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: "Tutor unavailable. Please try again." })}\n\n`);
    res.end();
  }
});

export default router;
