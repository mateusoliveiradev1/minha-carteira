import { Eye, EyeOff, TrendingUp, TrendingDown } from 'lucide-react';
import { useState, memo, useMemo } from 'react';
import { useWalletStore } from '../store/walletStore';

const BalanceCard = memo(() => {
  const [showBalance, setShowBalance] = useState(true);
  const { getBalance, transactions } = useWalletStore();
  
  const balance = useMemo(() => getBalance(), [getBalance]);
  const isPositive = balance >= 0;
  
  // Calculate monthly change (mock data for demo)
  const monthlyChange = useMemo(() => {
    // Aqui você pode implementar o cálculo real baseado nas transações
    return 12.5;
  }, [transactions]);
  
  const isMonthlyPositive = monthlyChange >= 0;

  return (
    <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 rounded-3xl p-4 sm:p-6 lg:p-8 text-white shadow-2xl border border-blue-400/30 dark:border-gray-600/30 backdrop-blur-sm relative overflow-hidden">
      {/* Efeito de brilho sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="relative z-10">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h2 className="text-lg sm:text-xl font-semibold opacity-95">Saldo Total</h2>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 sm:p-3 rounded-xl hover:bg-white/15 transition-all duration-300 backdrop-blur-sm"
        >
          {showBalance ? (
            <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
          ) : (
            <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
        </button>
      </div>
      
      <div className="mb-3 sm:mb-4">
        <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 tracking-tight">
          {showBalance ? (
            `R$ ${balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
          ) : (
            'R$ ••••••'
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {isMonthlyPositive ? (
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-green-300" />
          ) : (
            <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 text-red-300" />
          )}
          <span className={`text-xs sm:text-sm ${isMonthlyPositive ? 'text-green-300' : 'text-red-300'}`}>
            {isMonthlyPositive ? '+' : ''}{monthlyChange}% este mês
          </span>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-white/20">
        <div className="text-center">
          <div className="text-xs sm:text-sm opacity-80 mb-1">Receitas</div>
          <div className="text-sm sm:text-lg font-semibold text-green-300">
            R$ {transactions
              .filter(t => t.type === 'income')
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs sm:text-sm opacity-80 mb-1">Despesas</div>
          <div className="text-sm sm:text-lg font-semibold text-red-300">
            R$ {Math.abs(transactions
              .filter(t => t.type === 'expense')
              .reduce((sum, t) => sum + t.amount, 0))
              .toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
});

export default BalanceCard;