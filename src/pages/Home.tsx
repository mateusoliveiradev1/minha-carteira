import BalanceCard from '../components/BalanceCard';
import StatsCards from '../components/StatsCards';
import TransactionList from '../components/TransactionList';
import QuickActions from '../components/QuickActions';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-gray-900 dark:via-gray-900/80 dark:to-gray-800/50">
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 dark:from-gray-100 dark:via-blue-300 dark:to-indigo-300 bg-clip-text text-transparent mb-2 lg:mb-4">Dashboard</h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 font-medium">Bem-vindo de volta! Aqui está um resumo das suas finanças.</p>
        </div>
      
      {/* Balance Card */}
      <BalanceCard />
      
      {/* Stats Cards */}
      <StatsCards />
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        {/* Transaction List - Takes 2 columns on large screens */}
        <div className="xl:col-span-2">
          <TransactionList />
        </div>
        
        {/* Quick Actions - Takes 1 column on large screens */}
        <div>
          <QuickActions />
        </div>
      </div>
      </div>
    </div>
  );
}