import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";
import { useBudget } from "@/context/BudgetContext";
import { formatCurrency } from "@/utils/budget";
import { motion } from "framer-motion";

const cards = [
  {
    key: "income",
    label: "Total Income",
    icon: TrendingUp,
    getValue: (t: any) => t.totalIncome,
    className: "text-income",
    iconBg: "bg-income/10",
  },
  {
    key: "expenses",
    label: "Total Expenses",
    icon: TrendingDown,
    getValue: (t: any) => t.totalExpenses,
    className: "text-expense",
    iconBg: "bg-expense/10",
  },
  {
    key: "balance",
    label: "Current Balance",
    icon: Wallet,
    getValue: (t: any) => t.balance,
    className: "text-foreground",
    iconBg: "bg-primary/10",
  },
  {
    key: "budget",
    label: "Budget Remaining",
    icon: Target,
    getValue: (_t: any, monthlyBudget: number, monthlyExpenses: number) =>
      monthlyBudget - monthlyExpenses,
    className: "text-foreground",
    iconBg: "bg-warning/10",
  },
];

export default function SummaryCards() {
  const { totals, monthlyTotals, monthlyBudget } = useBudget();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const value = card.getValue(totals, monthlyBudget, monthlyTotals.totalExpenses);

        return (
          <motion.div
            key={card.key}
            className="card-glass p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.iconBg}`}>
                <Icon className={`h-4 w-4 ${card.className}`} />
              </div>
            </div>
            <p className={`mt-2 text-2xl font-bold tracking-tight font-mono ${card.className}`}>
              {formatCurrency(value)}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
