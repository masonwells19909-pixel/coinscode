import React from 'react';
import { NavLink } from 'react-router-dom';
import { Tv, Pickaxe, Crown, Users, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import clsx from 'clsx';

const BottomNav: React.FC = () => {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', icon: Tv, label: 'ads' },
    { to: '/mining', icon: Pickaxe, label: 'mining' },
    { to: '/vip', icon: Crown, label: 'vip' },
    { to: '/referral', icon: Users, label: 'referral' },
    { to: '/withdraw', icon: Wallet, label: 'withdraw' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-md bg-black/80 backdrop-blur-xl border-t border-white/10 pb-6 pt-2 px-2 pointer-events-auto">
        <ul className="flex justify-between items-center">
          {navItems.map((item) => (
            <li key={item.to} className="flex-1">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300",
                    isActive 
                      ? "text-cyan-400 scale-110" 
                      : "text-gray-500 hover:text-gray-300"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={clsx("relative p-1.5 rounded-full transition-all", isActive && "bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.3)]")}>
                      <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className="text-[10px] font-medium mt-1">{t(item.label as any)}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default BottomNav;
