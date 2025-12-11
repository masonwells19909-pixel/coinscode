import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Ads from './pages/Ads';
import Mining from './pages/Mining';
import VIP from './pages/VIP';
import Referral from './pages/Referral';
import Withdraw from './pages/Withdraw';
import { Loader2 } from 'lucide-react';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-cyan-500">
        <Loader2 className="animate-spin w-10 h-10" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Layout><Auth /></Layout>} />
            <Route path="/signup" element={<Layout><Auth /></Layout>} />
            
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Ads />} />
              <Route path="mining" element={<Mining />} />
              <Route path="vip" element={<VIP />} />
              <Route path="referral" element={<Referral />} />
              <Route path="withdraw" element={<Withdraw />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
