import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';
import { Copy, Users, DollarSign } from 'lucide-react';

const Referral: React.FC = () => {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [referrals, setReferrals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReferrals = async () => {
      if (!profile?.id) return;
      
      // In a real app, you'd fetch this from a 'referrals' table or by querying profiles with referrer_id
      // Since we don't have a direct list in the profile, we'll simulate or fetch if permissions allow
      // For this demo, we'll assume we can query profiles where referrer_id = current_user_id
      // Note: This requires RLS policy to allow reading other users' basic info if they referred them
      
      // Simulating empty list for now as we don't have other users
      setLoading(false);
    };

    fetchReferrals();
  }, [profile?.id]);

  const copyLink = () => {
    const link = `https://t.me/MyAppBot?start=${profile?.referral_code}`;
    navigator.clipboard.writeText(link);
    alert('Link copied!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <Users size={48} className="mx-auto text-cyan-400" />
        <h2 className="text-2xl font-bold text-white">{t('invite_friends')}</h2>
        <p className="text-gray-400 text-sm px-4">{t('invite_desc')}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 text-center">
          <p className="text-gray-400 text-xs mb-1">{t('friends_invited')}</p>
          <p className="text-xl font-bold text-white">0</p>
        </div>
        <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 text-center">
          <p className="text-gray-400 text-xs mb-1">{t('total_earnings')}</p>
          <p className="text-xl font-bold text-green-400">$0.00</p>
        </div>
      </div>

      {/* Link Card */}
      <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 p-4 rounded-xl border border-cyan-500/20">
        <p className="text-xs text-cyan-400 mb-2">{t('copy_link')}</p>
        <div className="flex gap-2">
          <div className="flex-1 bg-black/40 rounded-lg px-3 py-2 text-sm text-gray-300 truncate font-mono">
            https://t.me/MyAppBot?start={profile?.referral_code || '...'}
          </div>
          <button 
            onClick={copyLink}
            className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-lg transition-colors"
          >
            <Copy size={18} />
          </button>
        </div>
      </div>

      {/* List */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">{t('my_referrals')}</h3>
        {loading ? (
          <p className="text-center text-gray-500 text-sm">{t('loading')}</p>
        ) : referrals.length > 0 ? (
          <div className="space-y-2">
            {/* List items would go here */}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-900/30 rounded-xl border border-white/5 border-dashed">
            <p className="text-gray-500 text-sm">{t('no_referrals')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Referral;
