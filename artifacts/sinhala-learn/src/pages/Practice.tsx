import { useLocation } from "wouter";
import { PageWrapper } from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { Layers, Brain } from "lucide-react";

const CARDS = [
  {
    href: "/flashcards",
    label: "Flashcards",
    description: "Review Sinhala words",
    icon: Layers,
    color: "bg-teal-50 border-teal-200 hover:border-teal-400 text-teal-700",
    iconBg: "bg-teal-100",
    emoji: "🃏",
  },
  {
    href: "/quiz",
    label: "Quiz",
    description: "Test your Sinhala knowledge",
    icon: Brain,
    color: "bg-violet-50 border-violet-200 hover:border-violet-400 text-violet-700",
    iconBg: "bg-violet-100",
    emoji: "🧠",
  },
];

export function PracticePage() {
  const [, navigate] = useLocation();

  return (
    <PageWrapper>
      <div className="max-w-xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-1">Practice</h1>
          <p className="text-muted-foreground">Strengthen your Sinhala</p>
        </div>

        <div className="flex flex-col gap-4">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => navigate(card.href)}
                className={`flex items-center gap-5 p-6 rounded-2xl border-2 text-left transition-all duration-200 w-full ${card.color}`}
              >
                <div className={`${card.iconBg} p-4 rounded-xl shrink-0`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-bold text-xl leading-tight">
                    {card.emoji} {card.label}
                  </p>
                  <p className="text-sm opacity-70 mt-1">{card.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
