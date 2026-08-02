import { motion } from "framer-motion";

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3, ease: "easeOut" as const }
};

export function PageWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      {...pageTransition}
      className={`w-full max-w-5xl mx-auto px-4 py-8 pb-24 md:pb-8 md:p-8 ${className || ""}`}
    >
      {children}
    </motion.div>
  );
}
