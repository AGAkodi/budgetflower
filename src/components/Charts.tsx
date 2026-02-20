import { useMemo } from "react";
import { useBudget } from "@/context/BudgetContext";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { motion } from "framer-motion";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const CHART_COLORS = [
  "hsl(160, 84%, 39%)",
  "hsl(350, 89%, 60%)",
  "hsl(38, 92%, 50%)",
  "hsl(217, 91%, 60%)",
  "hsl(270, 67%, 58%)",
  "hsl(195, 83%, 49%)",
  "hsl(330, 70%, 55%)",
  "hsl(150, 60%, 45%)",
];

export default function Charts() {
  const { categoryExpenses, monthlyTotals } = useBudget();

  const pieData = useMemo(() => {
    const labels = Object.keys(categoryExpenses);
    const data = Object.values(categoryExpenses);
    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: CHART_COLORS.slice(0, labels.length),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    };
  }, [categoryExpenses]);

  const barData = useMemo(
    () => ({
      labels: ["This Month"],
      datasets: [
        {
          label: "Income",
          data: [monthlyTotals.totalIncome],
          backgroundColor: "hsl(160, 84%, 39%)",
          borderRadius: 6,
          barThickness: 40,
        },
        {
          label: "Expenses",
          data: [monthlyTotals.totalExpenses],
          backgroundColor: "hsl(350, 89%, 60%)",
          borderRadius: 6,
          barThickness: 40,
        },
      ],
    }),
    [monthlyTotals]
  );

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
          font: { size: 11, family: "Inter" },
          color: "hsl(215, 15%, 55%)",
        },
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "hsl(215, 15%, 55%)", font: { size: 11, family: "Inter" as const } },
        border: { display: false },
      },
      y: {
        grid: { color: "hsl(222, 30%, 16%)" },
        ticks: { color: "hsl(215, 15%, 55%)", font: { size: 11, family: "Inter" as const } },
        border: { display: false },
      },
    },
  };

  const hasPieData = Object.keys(categoryExpenses).length > 0;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <motion.div
        className="card-glass p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      >
        <h2 className="mb-4 text-base font-semibold text-foreground">Expenses by Category</h2>
        <div className="flex h-[260px] items-center justify-center">
          {hasPieData ? (
            <Pie data={pieData} options={chartOptions} />
          ) : (
            <p className="text-sm text-muted-foreground">No expenses this month</p>
          )}
        </div>
      </motion.div>

      <motion.div
        className="card-glass p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.8 }}
      >
        <h2 className="mb-4 text-base font-semibold text-foreground">Income vs Expenses</h2>
        <div className="h-[260px]">
          <Bar data={barData} options={barOptions} />
        </div>
      </motion.div>
    </div>
  );
}
