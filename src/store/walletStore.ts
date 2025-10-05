import { create } from 'zustand';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
}

export interface WalletState {
  balance: number;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  removeTransaction: (id: string) => void;
  getBalance: () => number;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  balance: 0,
  transactions: [
    {
      id: '1',
      type: 'income',
      amount: 2500,
      description: 'Salário',
      category: 'Trabalho',
      date: '2024-01-15'
    },
    {
      id: '2',
      type: 'expense',
      amount: 150,
      description: 'Supermercado',
      category: 'Alimentação',
      date: '2024-01-14'
    },
    {
      id: '3',
      type: 'expense',
      amount: 80,
      description: 'Combustível',
      category: 'Transporte',
      date: '2024-01-13'
    }
  ],
  
  addTransaction: (transaction) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    
    set((state) => ({
      transactions: [newTransaction, ...state.transactions],
      balance: state.balance + (transaction.type === 'income' ? transaction.amount : -transaction.amount)
    }));
  },
  
  removeTransaction: (id) => {
    set((state) => {
      const transaction = state.transactions.find(t => t.id === id);
      if (!transaction) return state;
      
      return {
        transactions: state.transactions.filter(t => t.id !== id),
        balance: state.balance - (transaction.type === 'income' ? transaction.amount : -transaction.amount)
      };
    });
  },
  
  getBalance: () => {
    const { transactions } = get();
    return transactions.reduce((acc, transaction) => {
      return acc + (transaction.type === 'income' ? transaction.amount : -transaction.amount);
    }, 0);
  }
}));