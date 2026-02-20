import { useBudget } from "@/context/BudgetContext";
import { exportToCSV } from "@/utils/csv";
import { Download, Trash2, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ActionBar() {
  const { transactions, clearAll } = useBudget();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => exportToCSV(transactions)}
          disabled={transactions.length === 0}
          className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
        <button
          onClick={() => setShowConfirm(true)}
          disabled={transactions.length === 0}
          className="flex items-center gap-2 rounded-lg border border-expense/30 bg-expense/10 px-4 py-2 text-sm font-medium text-expense transition-all hover:bg-expense/20 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Trash2 className="h-4 w-4" />
          Clear All
        </button>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              className="card-glass mx-4 w-full max-w-sm p-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-expense/10">
                <AlertTriangle className="h-6 w-6 text-expense" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Clear All Data?</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                This will permanently delete all {transactions.length} transactions. This action cannot be undone.
              </p>
              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    clearAll();
                    setShowConfirm(false);
                  }}
                  className="flex-1 rounded-lg bg-expense px-4 py-2.5 text-sm font-semibold text-expense-foreground hover:opacity-90"
                >
                  Delete All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
