import React from 'react';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersIcon from './icons/UsersIcon';
import { useLanguage } from '../contexts/LanguageContext';
import LogoutIcon from './icons/LogoutIcon';
import StoreIcon from './icons/StoreIcon';

type View = 'billing' | 'inventory' | 'debts' | 'dashboard';

interface HeaderProps {
  activeView: View;
  onSetView: (view: View) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onSetView, onLogout }) => {
  const { language, setLanguage, t } = useLanguage();

  const getButtonClasses = (view: View) => 
    `px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 flex items-center gap-2 ${
      activeView === view
        ? 'bg-primary text-white'
        : 'bg-slate-200 text-textPrimary hover:bg-slate-300'
    }`;

  const getLangButtonClasses = (lang: string) => 
    `px-3 py-1 text-sm rounded-md ${
      language === lang ? 'bg-primary text-white font-semibold' : 'hover:bg-slate-200'
    }`;


  return (
    <header className="bg-card shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <StoreIcon className="w-8 h-8 text-primary" />
          <h1 className="text-xl md:text-2xl font-bold text-primary">
            {t('kiranaStore')}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-2">
            <button onClick={() => onSetView('billing')} className={getButtonClasses('billing')}>
              {t('billing')}
            </button>
            <button onClick={() => onSetView('inventory')} className={getButtonClasses('inventory')}>
              {t('inventory')}
            </button>
            <button onClick={() => onSetView('debts')} className={getButtonClasses('debts')}>
              <UsersIcon className="w-5 h-5" />
              <span className="hidden sm:inline">{t('debts')}</span>
            </button>
            <button onClick={() => onSetView('dashboard')} className={getButtonClasses('dashboard')}>
              <ChartBarIcon className="w-5 h-5" />
              <span className="hidden sm:inline">{t('dashboard')}</span>
            </button>
          </nav>
          <div className="h-6 w-px bg-slate-300"></div>
          <div className="flex items-center gap-1">
            <button onClick={() => setLanguage('en')} className={getLangButtonClasses('en')}>
              EN
            </button>
            <button onClick={() => setLanguage('mr')} className={getLangButtonClasses('mr')}>
              मराठी
            </button>
          </div>
          <div className="h-6 w-px bg-slate-300"></div>
          <button 
            onClick={onLogout} 
            className="px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 flex items-center gap-2 bg-red-100 text-red-600 hover:bg-red-200"
            title={t('logout')}
          >
            <LogoutIcon className="w-5 h-5" />
            <span className="hidden sm:inline">{t('logout')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;