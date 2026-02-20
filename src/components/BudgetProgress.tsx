import { useState } from "react";
import { useBudget } from "@/context/BudgetContext";
import { formatCurrency } from "@/utils/budget";
import { motion } from "framer-motion";

export default function BudgetProgress() {
  const { monthlyBudget, monthlyTotals, setMonthlyBudget } = useBudget();
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(monthlyBudget.toString());

  const spent = monthlyTotals.totalExpenses;
  const percentage = monthlyBudget > 0 ? Math.min((spent / monthlyBudget) * 100, 100) : 0;

  const barColor =
    percentage > 90
      ? "bg-expense"
      : percentage > 70
      ? "bg-warning"
      : "bg-income";

  const statusText =
    percentage > 90
      ? "Over budget!"
      : percentage > 70
      ? "Approaching limit"
      : "On track";

  const save = () => {
    const val = parseFloat(input);
    if (val > 0) setMonthlyBudget(val);
    setEditing(false);
  };

  return (
    <motion.div
      className="card-glass p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Monthly Budget</h2>
        {editing ? (
          <div className="flex items-center gap-2">
            <input
              className="w-28 rounded-md border border-border bg-secondary px-2 py-1 text-sm text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary/40"
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && save()}
            />
            <button
              onClick={save}
              className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"
            >
              Save
            </button>
          </div>
        ) : (
          <button
            onClick={() => { setInput(monthlyBudget.toString()); setEditing(true); }}
            className="text-sm font-medium text-primary hover:underline"
          >
            {formatCurrency(monthlyBudget)}
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">
          {formatCurrency(spent)} of {formatCurrency(monthlyBudget)}
        </span>
        <span className={`font-semibold ${percentage > 90 ? "text-expense" : percentage > 70 ? "text-warning" : "text-income"}`}>
          {statusText} ({percentage.toFixed(0)}%)
        </span>
      </div>
    </motion.div>
  );
}
