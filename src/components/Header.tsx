import { Sun, Moon, Wallet } from "lucide-react";
import { useBudget } from "@/context/BudgetContext";
import { motion } from "framer-motion";

export default function Header() {
  const { darkMode, toggleDarkMode } = useBudget();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
            <Wallet className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground">BudgetFlow</h1>
            <p className="text-xs text-muted-foreground">Smart Finance Tracker</p>
          </div>
        </motion.div>

        <button
          onClick={toggleDarkMode}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary text-foreground transition-all hover:bg-accent"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
