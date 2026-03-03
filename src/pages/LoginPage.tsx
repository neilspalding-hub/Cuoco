import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Shuffle, TrendingUp, UserCircle } from 'lucide-react';
import FigLogo from '../components/FigLogo';
import { useAuthStore } from '../store/authStore';

const features = [
  { icon: Shuffle, label: 'Swipe through curated recipes' },
  { icon: BookOpen, label: 'Build your personal cookbook' },
  { icon: TrendingUp, label: 'Discover what\'s trending' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { continueAsGuest } = useAuthStore();

  const handleGuest = () => {
    continueAsGuest();
    navigate('/app/discover', { replace: true });
  };

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Top section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-12 pb-6 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <FigLogo size={80} />
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <h1 className="font-serif text-4xl font-bold mb-2" style={{ color: '#2D1B0E' }}>
            Welcome to Cuoco
          </h1>
          <p className="text-sm" style={{ color: '#7A6855' }}>
            Your personal recipe companion
          </p>
        </motion.div>

        {/* Feature list */}
        <motion.div
          className="w-full space-y-3 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {features.map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: '#F5EFE8' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#C4622D20' }}>
                <Icon size={16} style={{ color: '#C4622D' }} />
              </div>
              <span className="text-sm font-medium" style={{ color: '#2D1B0E' }}>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Button section */}
      <motion.div
        className="px-6 pb-10 space-y-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
      >
        {/* Google sign-in placeholder */}
        <button
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold text-sm border transition-all active:scale-95"
          style={{ background: '#FFFFFF', borderColor: '#E8DDD0', color: '#2D1B0E' }}
          onClick={handleGuest}
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
            <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        {/* Apple sign-in placeholder */}
        <button
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold text-sm text-white transition-all active:scale-95"
          style={{ background: '#000000' }}
          onClick={handleGuest}
        >
          <svg width="16" height="18" viewBox="0 0 814 1000" fill="white">
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 376.7 0 258.3 0 144.8 0 68.2 28.2 27.1 80.6 13.6 101.2 9.3 124.8 7 145.7 7c71 0 122 26 168.6 26 47.2 0 88.6-26.2 160.6-26.2 22.4 0 144.7 2.6 216.6 101.6zm-182.8-204c-30.5 36.5-81.5 64.3-131.6 64.3-5.8 0-11.6-.5-17.4-1.3 1.3-5.2 1.9-10.4 1.9-15.6 0-56.5-32.9-104.9-73.1-136.2C353.2 23.3 303.7 0 253.6 0c-2.6 0-5.2.1-7.8.3 7.8-56.5 30.5-105 66.2-141.8C347.1-176.6 404.6-200 461.6-200c34.3 0 81.1 10.4 108.8 30.2 27.7 19.8 45.6 51.1 45.6 85.5 0 42.8-23.2 84.1-10.7 120.3z"/>
          </svg>
          Continue with Apple
        </button>

        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px" style={{ background: '#E8DDD0' }} />
          <span className="text-xs" style={{ color: '#B0A090' }}>or</span>
          <div className="flex-1 h-px" style={{ background: '#E8DDD0' }} />
        </div>

        <button
          onClick={handleGuest}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm transition-all active:scale-95"
          style={{ color: '#C4622D' }}
        >
          <UserCircle size={16} />
          Continue as Guest
        </button>

        <p className="text-center text-xs" style={{ color: '#B0A090' }}>
          By continuing you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}
