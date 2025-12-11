import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Crown, Check } from 'lucide-react';
import clsx from 'clsx';

const VIP: React.FC = () => {
  const { profile } = useAuth();
  const { t } = useLanguage();

  const levels = [
    { level: 1, req: 15000, rate: 0.0005, color: 'from-blue-500 to-cyan-500' },
    { level: 2, req: 30000, rate: 0.0008, color: 'from-purple-500 to-pink-500' },
    { level: 3, req: 50000, rate: 0.001, color: 'from-yellow-400 to-orange-500' },
  ];

  const currentAds = profile?.ads_watched || 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-block p-3 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 mb-2">
          <Crown size={32} className="text-yellow-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">{t('vip_level')}</h2>
        <p className="text-gray-400 text-sm mt-1">
          {t('current_rate')}: <span className="text-green-400">${levels[(profile?.vip_level || 1) - 1]?.rate || 0.00025}</span>
        </p>
      </div>

      <div className="space-y-4">
        {levels.map((lvl) => {
          const isUnlocked = currentAds >= lvl.req;
          const isNext = !isUnlocked && (currentAds >= (levels[lvl.level - 2]?.req || 0));
          const progress = Math.min(100, Math.max(0, (currentAds / lvl.req) * 100));

          return (
            <div 
              key={lvl.level}
              className={clsx(
                "relative overflow-hidden rounded-xl p-1",
                isUnlocked ? `bg-gradient-to-r ${lvl.color}` : "bg-gray-800"
              )}
            >
              <div className="bg-gray-900 rounded-lg p-4 h-full relative z-10">
                <div className="flex justify-between items-center mb-2">
                  <h3 className={clsx("font-bold text-lg", isUnlocked ? "text-white" : "text-gray-500")}>
                    VIP {lvl.level}
                  </h3>
                  {isUnlocked ? (
                    <div className="bg-green-500/20 p-1 rounded-full">
                      <Check size={16} className="text-green-400" />
                    </div>
                  ) : (
                    <span className="text-xs text-gray-500 font-mono">{lvl.req.toLocaleString()} ADS</span>
                  )}
                </div>
                
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-400">{t('per_ad')}</span>
                  <span className={clsx("font-mono", isUnlocked ? "text-green-400" : "text-gray-600")}>
                    ${lvl.rate}
                  </span>
                </div>

                {!isUnlocked && (
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${lvl.color}`} 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                )}
                
                {!isUnlocked && (
                  <p className="text-right text-[10px] text-gray-500 mt-1">
                    {Math.max(0, lvl.req - currentAds).toLocaleString()} {t('remaining')}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VIP;
