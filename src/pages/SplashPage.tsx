import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FigLogo from '../components/FigLogo';
import { useAuthStore } from '../store/authStore';

export default function SplashPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (ready) {
      navigate(user ? '/app/discover' : '/login', { replace: true });
    }
  }, [ready, user, navigate]);

  return (
    <div className="h-full flex flex-col items-center justify-center gap-5" style={{ background: '#FDF8F3' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <FigLogo size={100} />
      </motion.div>

      <motion.h1
        className="font-serif text-5xl font-bold text-text-primary tracking-tight"
        style={{ color: '#2D1B0E' }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Cuoco
      </motion.h1>

      <motion.p
        className="text-base"
        style={{ color: '#7A6855', letterSpacing: '0.02em' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        Recipes worth cooking
      </motion.p>
    </div>
  );
}
