import { Plus, Minus, PieChart, Download } from 'lucide-react';
import { useState, memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AddTransactionModal from './AddTransactionModal';

const QuickActions = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'income' | 'expense'>('expense');
  const navigate = useNavigate();

  const openModal = useCallback((type: 'income' | 'expense') => {
    setModalType(type);
    setIsModalOpen(true);
  }, []);

  const handleViewReports = useCallback(() => {
    navigate('/reports');
  }, [navigate]);

  const handleExportData = useCallback(() => {
    // Simulate data export
    const data = {
      exportDate: new Date().toISOString(),
      message: 'Dados exportados com sucesso!'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wallet-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const actions = [
    {
      icon: Plus,
      label: 'Adicionar Receita',
      color: 'bg-green-500 hover:bg-green-600',
      action: () => openModal('income')
    },
    {
      icon: Minus,
      label: 'Adicionar Despesa',
      color: 'bg-red-500 hover:bg-red-600',
      action: () => openModal('expense')
    },
    {
      icon: PieChart,
      label: 'Ver Relatórios',
      color: 'bg-blue-500 hover:bg-blue-600',
      action: handleViewReports
    },
    {
      icon: Download,
      label: 'Exportar Dados',
      color: 'bg-purple-500 hover:bg-purple-600',
      action: handleExportData
    }
  ];

  return (
    <div className="bg-gradient-to-br from-white to-slate-50/50 dark:from-gray-800 dark:to-gray-900/50 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-8 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">Ações Rápidas</h3>
      
      <div className="grid grid-cols-2 gap-6">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.action}
              className={`
                flex flex-col items-center justify-center p-8 rounded-3xl text-white transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 ring-2 ring-white/20
                ${action.color}
              `}
            >
              <Icon className="h-10 w-10 mb-4" />
              <span className="text-base font-bold text-center leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>
      
      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={useCallback(() => setIsModalOpen(false), [])}
        initialType={modalType}
      />
    </div>
  );
});

export default QuickActions;