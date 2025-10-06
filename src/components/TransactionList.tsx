import { ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';
import { useState, memo, useCallback } from 'react';
import { useWalletStore, Transaction } from '../store/walletStore';
import AddTransactionModal from './AddTransactionModal';

const TransactionList = memo(() => {
  const { transactions } = useWalletStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const recentTransactions = transactions.slice(0, 5);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Trabalho': 'bg-green-100 text-green-800',
      'Alimentação': 'bg-orange-100 text-orange-800',
      'Transporte': 'bg-blue-100 text-blue-800',
      'Lazer': 'bg-purple-100 text-purple-800',
      'Saúde': 'bg-red-100 text-red-800',
      'Educação': 'bg-indigo-100 text-indigo-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-gradient-to-br from-white to-slate-50/50 dark:from-gray-800 dark:to-gray-900/50 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-8 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Transações Recentes</h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
        >
          <Plus className="h-5 w-5" />
          <span className="font-semibold">Nova</span>
        </button>
      </div>
      
      <div className="space-y-3">
        {recentTransactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between p-5 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/30 dark:hover:from-gray-700/50 dark:hover:to-gray-600/30 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-blue-100/50 dark:hover:border-gray-600/50">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-2xl shadow-lg ${
                transaction.type === 'income' 
                  ? 'bg-gradient-to-br from-green-100 to-green-200 ring-2 ring-green-200/50' 
                  : 'bg-gradient-to-br from-red-100 to-red-200 ring-2 ring-red-200/50'
              }`}>
                {transaction.type === 'income' ? (
                  <ArrowUpRight className="h-5 w-5 text-green-600" />
                ) : (
                  <ArrowDownLeft className="h-5 w-5 text-red-600" />
                )}
              </div>
              
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-lg">{transaction.description}</p>
                <div className="flex items-center space-x-3 mt-2">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(transaction.category)}`}>
                    {transaction.category}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{formatDate(transaction.date)}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <p className={`font-bold text-xl ${
                transaction.type === 'income' 
                  ? 'text-green-600' 
                  : 'text-red-600'
              }`}>
                {transaction.type === 'income' ? '+' : '-'}R$ {Math.abs(transaction.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      {transactions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">Nenhuma transação encontrada</p>
        </div>
      )}
      
      {transactions.length > 5 && (
        <div className="mt-4 text-center">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Ver todas as transações
          </button>
        </div>
      )}
      
      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={useCallback(() => setIsModalOpen(false), [])} 
      />
    </div>
  );
});

export default TransactionList;