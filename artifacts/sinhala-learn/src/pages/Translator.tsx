import { useState } from "react";
import { PageWrapper } from "@/components/PageWrapper";
import { searchVocab, vocabularyCategories, VocabItem } from "@/data/vocabulary";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRightLeft, BookOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Direction = "en-si" | "si-en";

export function TranslatorPage() {
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState<Direction>("en-si");
  const [results, setResults] = useState<VocabItem[]>([]);
  const [searched, setSearched] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Object.keys(vocabularyCategories);

  const handleSearch = (value: string) => {
    setQuery(value);
    setSearched(true);
    setActiveCategory(null);
    if (!value.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    const q = value.trim().toLowerCase();
    const filtered = direction === "en-si"
      ? Object.values(vocabularyCategories).flat().filter(
          (item) => item.english.toLowerCase().includes(q) || item.romanization.toLowerCase().includes(q)
        )
      : Object.values(vocabularyCategories).flat().filter(
          (item) => item.sinhala.includes(value.trim()) || item.romanization.toLowerCase().includes(q)
        );
    setResults(filtered);
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat === activeCategory ? null : cat);
    setQuery("");
    setResults([]);
    setSearched(false);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setSearched(false);
  };

  const displayedItems = activeCategory
    ? vocabularyCategories[activeCategory]
    : results;

  const showBrowse = !searched && !activeCategory;

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-1">Translator</h1>
          <p className="text-muted-foreground">Search from 200+ Sinhala words and phrases</p>
        </div>

        {/* Direction Toggle */}
        <div className="flex items-center gap-3 mb-4">
          <span className={cn("text-sm font-semibold", direction === "en-si" ? "text-primary" : "text-muted-foreground")}>
            English
          </span>
          <button
            onClick={() => {
              setDirection(direction === "en-si" ? "si-en" : "en-si");
              clearSearch();
            }}
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
          <span className={cn("text-sm font-semibold sinhala-text", direction === "si-en" ? "text-primary" : "text-muted-foreground")}>
            සිංහල
          </span>
        </div>

        {/* Search Box */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={direction === "en-si" ? "Type an English word..." : "Type a Sinhala word..."}
            className={cn(
              "w-full pl-12 pr-12 py-4 rounded-2xl border-2 border-border bg-card text-foreground placeholder:text-muted-foreground",
              "focus:outline-none focus:border-primary transition-colors text-lg",
              direction === "si-en" && "sinhala-text"
            )}
          />
          {query && (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {searched && results.length === 0 && (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12 text-muted-foreground"
            >
              <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No results found for "{query}"</p>
              <p className="text-sm mt-1">Try a different word or browse by category below</p>
            </motion.div>
          )}

          {displayedItems.length > 0 && (
            <motion.div
              key={activeCategory ?? "results"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 mb-8"
            >
              {activeCategory && (
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-semibold text-foreground">{activeCategory}</h2>
                  <span className="text-sm text-muted-foreground">{displayedItems.length} words</span>
                </div>
              )}
              {!activeCategory && searched && (
                <p className="text-sm text-muted-foreground mb-2">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
              )}
              {displayedItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground capitalize">{item.english}</p>
                    <p className="text-sm text-muted-foreground">{item.romanization}</p>
                    <span className="inline-block mt-1 text-xs bg-accent text-muted-foreground px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="sinhala-text text-3xl font-bold text-primary">{item.sinhala}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Browse by Category */}
        {showBrowse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              <h2 className="font-semibold text-foreground">Browse by Category</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((cat) => {
                const count = vocabularyCategories[cat].length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={cn(
                      "p-4 rounded-2xl border-2 text-left transition-all",
                      isActive
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
                    )}
                  >
                    <p className="font-semibold text-sm">{cat}</p>
                    <p className="text-xs text-muted-foreground mt-1">{count} words</p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Category results shown when browsing */}
        {activeCategory && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2">
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                      activeCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:bg-accent border border-border"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </PageWrapper>
  );
}
