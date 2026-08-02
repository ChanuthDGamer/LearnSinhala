import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ItemCardProps = {
  sinhala: string;
  romanization: string;
  english: string;
  isLearned: boolean;
  onClick: () => void;
  index: number;
};

export function ItemCard({ sinhala, romanization, english, isLearned, onClick, index }: ItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center p-6 rounded-2xl cursor-pointer transition-all duration-300",
        "border-2 hover:-translate-y-1",
        isLearned
          ? "bg-primary/5 border-primary shadow-sm"
          : "bg-card border-transparent shadow hover:shadow-md hover:border-primary/30"
      )}
    >
      <div className="absolute top-3 right-3">
        {isLearned && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </motion.div>
        )}
      </div>
      <div className="sinhala-text text-5xl font-bold text-foreground mb-3 leading-tight">
        {sinhala}
      </div>
      <div className="text-lg font-medium text-foreground mb-1">{romanization}</div>
      <div className="text-sm text-muted-foreground">{english}</div>
    </motion.div>
  );
}
