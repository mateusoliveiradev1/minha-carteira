import { Wallet, Menu, Bell, User, LogOut, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-gradient-to-r from-white via-blue-50/30 to-indigo-50/20 dark:from-gray-800 dark:via-gray-800/80 dark:to-gray-900/50 shadow-xl border-b border-blue-100/50 dark:border-gray-700/50 px-6 py-4 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 sm:p-3 rounded-2xl hover:bg-blue-100/50 dark:hover:bg-gray-700/50 transition-all duration-300 lg:hidden hover:scale-105"
          >
            <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </button>
          
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg ring-2 ring-blue-200/50">
              <Wallet className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Minha Carteira</h1>
          </Link>
        </div>

        <div className="flex items-center space-x-1 sm:space-x-2">
          <button 
            onClick={toggleTheme}
            className="p-2 sm:p-3 rounded-2xl hover:bg-blue-100/50 dark:hover:bg-gray-700/50 transition-all duration-300 hover:scale-105"
            title={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
            )}
          </button>

          <button className="p-2 sm:p-3 rounded-2xl hover:bg-blue-100/50 dark:hover:bg-gray-700/50 transition-all duration-300 relative hover:scale-105">
            <Bell className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 dark:text-gray-300" />
            <span className="absolute -top-1 -right-1 h-3 w-3 sm:h-4 sm:w-4 bg-gradient-to-br from-red-400 to-red-500 rounded-full shadow-lg ring-2 ring-white dark:ring-gray-800"></span>
          </button>
          
          <Link to="/settings" className="p-2 sm:p-3 rounded-2xl hover:bg-blue-100/50 dark:hover:bg-gray-700/50 transition-all duration-300 hover:scale-105">
            <User className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 dark:text-gray-300" />
          </Link>
          
          <Link to="/login" className="p-2 sm:p-3 rounded-2xl hover:bg-red-100/50 dark:hover:bg-red-900/50 transition-all duration-300 hover:scale-105">
            <LogOut className="h-5 w-5 sm:h-6 sm:w-6 text-red-600 dark:text-red-400" />
          </Link>
        </div>
      </div>
    </header>
  );
}