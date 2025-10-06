import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { memo, useMemo } from 'react';
import { useWalletStore } from '../store/walletStore';

const StatsCards = memo(() => {
  const { transactions } = useWalletStore();
  
  // Calculate statistics with useMemo for performance
  const stats = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear;
    });
    
    const monthlyIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const monthlyExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const totalTransactions = transactions.length;
    const averageTransaction = transactions.length > 0 
      ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length 
      : 0;

    return {
      monthlyIncome,
      monthlyExpenses,
      totalTransactions,
      averageTransaction
    };
  }, [transactions]);

  const statsCards = useMemo(() => [
    {
      title: 'Receita Mensal',
      value: `R$ ${stats.monthlyIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-green-100/50 dark:from-gray-800 dark:to-gray-700/50',
      borderColor: 'border-green-200/50 dark:border-gray-600/50',
      iconBg: 'bg-green-100 dark:bg-gray-700',
      change: '+12%'
    },
    {
      title: 'Gastos Mensais',
      value: `R$ ${Math.abs(stats.monthlyExpenses).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-gradient-to-br from-red-50 to-red-100/50 dark:from-gray-800 dark:to-gray-700/50',
      borderColor: 'border-red-200/50 dark:border-gray-600/50',
      iconBg: 'bg-red-100 dark:bg-gray-700',
      change: '-8%'
    },
    {
      title: 'Total de Transações',
      value: stats.totalTransactions.toString(),
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-gray-800 dark:to-gray-700/50',
      borderColor: 'border-blue-200/50 dark:border-gray-600/50',
      iconBg: 'bg-blue-100 dark:bg-gray-700',
      change: '+5'
    },
    {
      title: 'Média por Transação',
      value: `R$ ${stats.averageTransaction.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-gray-800 dark:to-gray-700/50',
      borderColor: 'border-purple-200/50 dark:border-gray-600/50',
      iconBg: 'bg-purple-100 dark:bg-gray-700',
      change: '+3%'
    }
  ], [stats]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statsCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className={`${stat.bgColor} rounded-3xl shadow-xl border ${stat.borderColor || 'border-gray-200/50'} p-4 sm:p-6 lg:p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 backdrop-blur-sm`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide mb-2">{stat.title}</p>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-3">{stat.value}</p>
                <p className={`text-xs sm:text-sm font-medium ${stat.color} flex items-center gap-1`}>
                  {stat.change} vs mês anterior
                </p>
              </div>
              <div className={`p-3 sm:p-4 rounded-2xl ${stat.iconBg || stat.bgColor} shadow-lg ring-1 ring-white/20`}>
                <Icon className={`h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 ${stat.color}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
});

export default StatsCards;