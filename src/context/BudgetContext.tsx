import React, { createContext, useContext, useCallback } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  Transaction,
  generateId,
  calculateTotals,
  expensesByCategory,
  currentMonthTransactions,
} from "@/utils/budget";

interface BudgetContextType {
  transactions: Transaction[];
  monthlyBudget: number;
  darkMode: boolean;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setMonthlyBudget: (amount: number) => void;
  toggleDarkMode: () => void;
  clearAll: () => void;
  totals: ReturnType<typeof calculateTotals>;
  monthlyTotals: ReturnType<typeof calculateTotals>;
  categoryExpenses: Record<string, number>;
}

const BudgetContext = createContext<BudgetContextType | null>(null);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>("budget-transactions", []);
  const [monthlyBudget, setMonthlyBudget] = useLocalStorage<number>("budget-monthly-limit", 2000);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("budget-dark-mode", true);

  // Apply dark mode class
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const addTransaction = useCallback(
    (t: Omit<Transaction, "id">) => {
      setTransactions((prev) => [{ ...t, id: generateId() }, ...prev]);
    },
    [setTransactions]
  );

  const updateTransaction = useCallback(
    (updated: Transaction) => {
      setTransactions((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
    },
    [setTransactions]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    },
    [setTransactions]
  );

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, [setDarkMode]);

  const clearAll = useCallback(() => {
    setTransactions([]);
  }, [setTransactions]);

  const monthTxns = currentMonthTransactions(transactions);
  const totals = calculateTotals(transactions);
  const monthlyTotals = calculateTotals(monthTxns);
  const categoryExpenses = expensesByCategory(monthTxns);

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        monthlyBudget,
        darkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setMonthlyBudget,
        toggleDarkMode,
        clearAll,
        totals,
        monthlyTotals,
        categoryExpenses,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error("useBudget must be used within BudgetProvider");
  return ctx;
}
