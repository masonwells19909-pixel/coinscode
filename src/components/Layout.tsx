import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { language, setLanguage, t } = useLanguage();
  const { profile } = useAuth();
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen bg-black text-white font-sans relative overflow-hidden flex flex-col items-center">
      {/* Background Glow Effects - Matching the reference image */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Blue Glow Top Left */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-40"></div>
        {/* Orange Glow Bottom Right */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-orange-600 rounded-full blur-[100px] opacity-40"></div>
        {/* Subtle Side Glows */}
        <div className="absolute top-1/2 -left-32 w-40 h-96 bg-cyan-900 rounded-full blur-[80px] opacity-20"></div>
        <div className="absolute top-1/2 -right-32 w-40 h-96 bg-orange-900 rounded-full blur-[80px] opacity-20"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-md h-full min-h-screen flex flex-col bg-black/40 backdrop-blur-sm border-x border-white/5 shadow-2xl">
        
        {/* Header */}
        {!isAuthPage && (
          <header className="p-4 flex justify-between items-center bg-black/20 backdrop-blur-md sticky top-0 z-20 border-b border-white/5">
            <div className="flex flex-col">
              <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                CryptoMiner
              </h1>
              {profile && (
                <span className="text-xs text-gray-400">
                  {t('balance')}: <span className="text-green-400 font-mono">${profile.balance.toFixed(5)}</span>
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <div className="relative group">
                <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                  <Globe size={18} className="text-gray-300" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-32 bg-gray-900 border border-white/10 rounded-lg shadow-xl overflow-hidden hidden group-hover:block rtl:right-auto rtl:left-0">
                  <button onClick={() => setLanguage('ar')} className={`w-full text-left rtl:text-right px-4 py-2 text-sm hover:bg-white/5 ${language === 'ar' ? 'text-cyan-400' : 'text-gray-300'}`}>العربية</button>
                  <button onClick={() => setLanguage('en')} className={`w-full text-left rtl:text-right px-4 py-2 text-sm hover:bg-white/5 ${language === 'en' ? 'text-cyan-400' : 'text-gray-300'}`}>English</button>
                  <button onClick={() => setLanguage('ru')} className={`w-full text-left rtl:text-right px-4 py-2 text-sm hover:bg-white/5 ${language === 'ru' ? 'text-cyan-400' : 'text-gray-300'}`}>Русский</button>
                </div>
              </div>
            </div>
          </header>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 pb-24 overflow-y-auto scrollbar-hide">
          {children || <Outlet />}
        </main>

        {/* Bottom Navigation */}
        {!isAuthPage && <BottomNav />}
      </div>
    </div>
  );
};

export default Layout;
