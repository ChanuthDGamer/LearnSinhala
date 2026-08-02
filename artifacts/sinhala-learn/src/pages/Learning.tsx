import { useLocation } from "wouter";
import { PageWrapper } from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { BookA, CaseSensitive, MessageCircle, Hash } from "lucide-react";

const SECTIONS = [
  {
    href: "/vowels",
    label: "Vowels",
    description: "18 Sinhala vowel characters with romanization",
    icon: BookA,
    color: "bg-amber-50 border-amber-200 hover:border-amber-400 text-amber-700",
    iconBg: "bg-amber-100",
  },
  {
    href: "/consonants",
    label: "Consonants",
    description: "40 Sinhala consonant characters with romanization",
    icon: CaseSensitive,
    color: "bg-teal-50 border-teal-200 hover:border-teal-400 text-teal-700",
    iconBg: "bg-teal-100",
  },
  {
    href: "/phrases",
    label: "Phrases",
    description: "Essential everyday phrases for beginners",
    icon: MessageCircle,
    color: "bg-rose-50 border-rose-200 hover:border-rose-400 text-rose-700",
    iconBg: "bg-rose-100",
  },
  {
    href: "/numbers",
    label: "Numbers",
    description: "Numbers 1–20 in Sinhala script",
    icon: Hash,
    color: "bg-violet-50 border-violet-200 hover:border-violet-400 text-violet-700",
    iconBg: "bg-violet-100",
  },
];

export function LearningPage() {
  const [, navigate] = useLocation();

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-1">Learning</h1>
          <p className="text-muted-foreground">Choose a section to start learning</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECTIONS.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.button
                key={section.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => navigate(section.href)}
                className={`flex items-center gap-4 p-6 rounded-2xl border-2 text-left transition-all duration-200 ${section.color}`}
              >
                <div className={`${section.iconBg} p-3 rounded-xl shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg leading-tight">{section.label}</p>
                  <p className="text-sm opacity-70 mt-0.5">{section.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
