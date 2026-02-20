import Header from "@/components/Header";
import SummaryCards from "@/components/SummaryCards";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";
import BudgetProgress from "@/components/BudgetProgress";
import Charts from "@/components/Charts";
import ActionBar from "@/components/ActionBar";
import InstallPrompt from "@/components/InstallPrompt";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <InstallPrompt />
      <Header />
      <main className="container mx-auto space-y-6 px-4 py-6">
        <SummaryCards />
        <BudgetProgress />
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="space-y-6">
            <TransactionForm />
            <ActionBar />
          </div>
          <TransactionList />
        </div>
        <Charts />
      </main>
    </div>
  );
};

export default Index;
