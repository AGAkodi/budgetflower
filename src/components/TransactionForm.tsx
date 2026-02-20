import { useState } from "react";
import { useBudget } from "@/context/BudgetContext";
import { CATEGORIES } from "@/utils/budget";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function TransactionForm() {
  const { addTransaction } = useBudget();
  const [form, setForm] = useState({
    description: "",
    amount: "",
    type: "expense" as "income" | "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || parseFloat(form.amount) <= 0) e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    addTransaction({
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
    });
    setForm({ description: "", amount: "", type: "expense", category: "Food", date: new Date().toISOString().slice(0, 10) });
    setErrors({});
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all";

  return (
    <motion.div
      className="card-glass p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <h2 className="mb-4 text-base font-semibold text-foreground">Add Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <input
              className={inputClass}
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              maxLength={100}
            />
            {errors.description && <p className="mt-1 text-xs text-expense">{errors.description}</p>}
          </div>
          <div>
            <input
              className={inputClass}
              placeholder="Amount"
              type="number"
              step="0.01"
              min="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
            {errors.amount && <p className="mt-1 text-xs text-expense">{errors.amount}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex gap-2">
            {(["income", "expense"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm({ ...form, type: t })}
                className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  form.type === t
                    ? t === "income"
                      ? "gradient-income text-income-foreground"
                      : "gradient-expense text-expense-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-accent"
                }`}
              >
                {t === "income" ? "Income" : "Expense"}
              </button>
            ))}
          </div>
          <select
            className={inputClass}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <div>
            <input
              className={inputClass}
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            {errors.date && <p className="mt-1 text-xs text-expense">{errors.date}</p>}
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </button>
      </form>
    </motion.div>
  );
}
