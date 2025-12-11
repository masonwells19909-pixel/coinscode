import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';
import { Play, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Ads: React.FC = () => {
  const { profile, refreshProfile } = useAuth();
  const { t } = useLanguage();
  const [watching, setWatching] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleWatchAd = async () => {
    if (watching) return;
    setWatching(true);
    setCompleted(false);

    // Simulate ad duration (3 seconds)
    setTimeout(async () => {
      try {
        const { error } = await supabase.rpc('watch_ad');
        
        if (error) {
            console.error(error);
            alert(t('error'));
        } else {
            setCompleted(true);
            await refreshProfile();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setWatching(false);
        // Reset completed state after showing success animation
        setTimeout(() => setCompleted(false), 2000);
      }
    }, 3000);
  };

  const getRewardRate = () => {
    if (!profile) return 0.00025;
    if (profile.vip_level === 3) return 0.001;
    if (profile.vip_level === 2) return 0.0008;
    if (profile.vip_level === 1) return 0.0005;
    return 0.00025;
  };

  return (
    <div className="space-y-6">
      {/* Stats Card */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-white/10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="flex justify-between items-start relative z-10">
          <div>
            <p className="text-gray-400 text-sm mb-1">{t('balance')}</p>
            <h2 className="text-3xl font-bold text-white font-mono">
              ${profile?.balance.toFixed(5) || '0.00000'}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-xs mb-1">{t('ads_watched')}</p>
            <p className="text-xl font-bold text-cyan-400 font-mono">
              {profile?.ads_watched || 0}
            </p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-xs text-gray-400">
          <span>{t('daily_limit')}: 5000</span>
          <span>{t('per_ad')}: <span className="text-green-400">${getRewardRate()}</span></span>
        </div>
      </div>

      {/* Ad Watch Area */}
      <div className="bg-black/20 rounded-2xl p-8 border border-white/5 flex flex-col items-center justify-center min-h-[300px] relative">
        <AnimatePresence mode="wait">
          {completed ? (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="flex flex-col items-center text-green-400"
            >
              <CheckCircle2 size={64} className="mb-4" />
              <h3 className="text-xl font-bold">+{getRewardRate()} USD</h3>
            </motion.div>
          ) : watching ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <div className="w-20 h-20 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-mono text-cyan-400">AD</span>
                </div>
              </div>
              <p className="mt-4 text-gray-400 animate-pulse">{t('watching')}</p>
            </motion.div>
          ) : (
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWatchAd}
              className="group relative w-32 h-32 rounded-full bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center shadow-[0_0_30px_rgba(8,145,178,0.4)] hover:shadow-[0_0_50px_rgba(8,145,178,0.6)] transition-all"
            >
              <Play size={40} className="text-white fill-white ml-1" />
              <div className="absolute inset-0 rounded-full border border-white/20 scale-110 opacity-0 group-hover:scale-125 group-hover:opacity-100 transition-all duration-500"></div>
            </motion.button>
          )}
        </AnimatePresence>
        
        {!watching && !completed && (
          <p className="mt-6 text-gray-400 text-sm font-medium">{t('watch_ad')}</p>
        )}
      </div>
    </div>
  );
};

export default Ads;
