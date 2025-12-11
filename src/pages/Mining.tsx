import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Lock, Pickaxe, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const Mining: React.FC = () => {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const isUnlocked = (profile?.ads_watched || 0) >= 10000;

  const handleSpin = () => {
    if (spinning || !isUnlocked) return;
    setSpinning(true);
    
    // Random rotation between 720 and 1440 degrees
    const newRotation = rotation + 720 + Math.random() * 720;
    setRotation(newRotation);

    setTimeout(() => {
      setSpinning(false);
      // Here you would call backend to claim reward
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
          {t('mining_wheel')}
        </h2>
        {!isUnlocked && (
          <p className="text-red-400 text-xs mt-2 bg-red-900/20 py-1 px-3 rounded-full inline-block">
            {t('insufficient_ads')}
          </p>
        )}
      </div>

      {/* Wheel Section */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        {!isUnlocked && (
          <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm rounded-full flex flex-col items-center justify-center text-gray-400">
            <Lock size={32} className="mb-2" />
            <span className="text-xs font-mono">10,000 ADS</span>
          </div>
        )}
        
        {/* Wheel Pointer */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-white drop-shadow-lg"></div>

        {/* The Wheel */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: "circOut" }}
          className="w-full h-full rounded-full border-4 border-orange-500/30 relative overflow-hidden bg-gray-900 shadow-[0_0_40px_rgba(249,115,22,0.2)]"
          style={{
            background: 'conic-gradient(from 0deg, #1f2937 0deg 60deg, #374151 60deg 120deg, #1f2937 120deg 180deg, #374151 180deg 240deg, #1f2937 240deg 300deg, #374151 300deg 360deg)'
          }}
        >
          {/* Wheel Segments Content */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div 
              key={i} 
              className="absolute w-full h-full top-0 left-0 flex justify-center pt-4"
              style={{ transform: `rotate(${deg}deg)` }}
            >
              <span className="text-xs font-bold text-orange-400">{(i + 1) * 0.1}$</span>
            </div>
          ))}
        </motion.div>

        {/* Spin Button */}
        <button
          onClick={handleSpin}
          disabled={!isUnlocked || spinning}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white font-bold text-xs shadow-lg flex items-center justify-center z-10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('spin')}
        </button>
      </div>

      {/* Rules & Deposit Info */}
      <div className="bg-gray-900/50 rounded-xl p-4 border border-white/10">
        <div className="flex items-center gap-2 mb-3 text-orange-400">
          <Info size={16} />
          <h3 className="font-bold text-sm">{t('mining_rules')}</h3>
        </div>
        <ul className="space-y-2 text-xs text-gray-400">
          <li className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            {t('deposit_min')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            {t('deposit_max')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            {t('profit_fixed')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
            {t('withdraw_deposit')}
          </li>
        </ul>
        
        <button className="w-full mt-4 bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 border border-orange-600/50 py-2 rounded-lg text-sm transition-colors">
          {t('deposit')} (Demo)
        </button>
      </div>
    </div>
  );
};

export default Mining;
