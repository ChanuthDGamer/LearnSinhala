/**
 * PhoneticGuide — reusable phonetic typing guide for LearnSinhala.
 *
 * Exports:
 *   <PhoneticGuideButton />   — ⓘ trigger that opens the modal
 *   <PhoneticGuideTip />      — one-line tip shown below a phonetic input
 *   PHONETIC_PAIRS            — the canonical mapping list for reuse elsewhere
 */

import { useState } from "react";
import { X, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/* ── Canonical mapping data ─────────────────────────── */
export const PHONETIC_PAIRS: { roman: string; sinhala: string; note?: string }[] = [
  { roman: "da",  sinhala: "ද" },
  { roman: "Da",  sinhala: "ඩ" },
  { roman: "dha", sinhala: "ධ" },
  { roman: "Dha", sinhala: "ඪ" },
  { roman: "la",  sinhala: "ල" },
  { roman: "La",  sinhala: "ළ" },
  { roman: "sa",  sinhala: "ස" },
  { roman: "sha", sinhala: "ශ" },
  { roman: "Sha", sinhala: "ෂ" },
  { roman: "na",  sinhala: "න" },
  { roman: "Na",  sinhala: "ණ" },
];

/* Pairs grouped for display: [lowercase, uppercase-variant] */
const PAIR_GROUPS: [
  { roman: string; sinhala: string },
  { roman: string; sinhala: string },
][] = [
  [{ roman: "da", sinhala: "ද" }, { roman: "Da", sinhala: "ඩ" }],
  [{ roman: "dha", sinhala: "ධ" }, { roman: "Dha", sinhala: "ඪ" }],
  [{ roman: "la", sinhala: "ල" }, { roman: "La", sinhala: "ළ" }],
  [{ roman: "sa", sinhala: "ස" }, { roman: "sha", sinhala: "ශ" }],
  [{ roman: "sha", sinhala: "ශ" }, { roman: "Sha", sinhala: "ෂ" }],
  [{ roman: "na", sinhala: "න" }, { roman: "Na", sinhala: "ණ" }],
];

/* ── Modal ──────────────────────────────────────────── */
function PhoneticGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-sm bg-card border border-border rounded-2xl shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-bold text-foreground text-base">Phonetic Typing Guide</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-accent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-4 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Capital letter tip callout */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
            <p className="font-semibold text-amber-800 text-sm">💡 Capital Letter Tip</p>
            <p className="text-amber-700 text-sm leading-relaxed">
              Some Sinhala letters use capital letters in phonetic typing to
              distinguish them from similar sounds.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-mono text-amber-900">
              <span><span className="font-semibold">da</span> → ද &nbsp; <span className="font-semibold">Da</span> → ඩ</span>
              <span><span className="font-semibold">la</span> → ල &nbsp; <span className="font-semibold">La</span> → ළ</span>
            </div>
          </div>

          {/* Full reference table */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Full reference
            </p>
            <div className="space-y-1">
              {PHONETIC_PAIRS.map(({ roman, sinhala }) => (
                <div
                  key={roman + sinhala}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <code className="text-sm font-mono text-foreground bg-accent px-2 py-0.5 rounded">
                    {roman}
                  </code>
                  <span className="text-muted-foreground text-xs">→</span>
                  <span className="text-2xl font-bold text-primary">{sinhala}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-border bg-accent/30">
          <p className="text-xs text-muted-foreground text-center">
            Tip: lowercase and uppercase create <em>different</em> Sinhala letters.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Exported button ────────────────────────────────── */
export function PhoneticGuideButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors ${className}`}
        title="Open phonetic typing guide"
        type="button"
      >
        <Info className="w-3.5 h-3.5" />
        <span>Guide</span>
      </button>

      <AnimatePresence>
        {open && <PhoneticGuideModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

/* ── Exported tip line ──────────────────────────────── */
export function PhoneticGuideTip({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-muted-foreground ${className}`}>
      Tip: Capital letters create different Sinhala sounds. Try{" "}
      <code className="bg-accent px-1 rounded text-foreground/80">da</code> vs.{" "}
      <code className="bg-accent px-1 rounded text-foreground/80">Da</code>.
    </p>
  );
}
