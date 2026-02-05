import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, TrendingUp } from 'lucide-react';

export default function LiveVisitorCounter() {
  const [visitorCount, setVisitorCount] = useState(42);

  useEffect(() => {
    // Simulate live visitor count changes
    const interval = setInterval(() => {
      setVisitorCount((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newCount = prev + change;
        return Math.max(15, Math.min(89, newCount));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-4 left-4 z-[100]"
    >
      <div className="bg-white dark:bg-brand-purple-light rounded-full shadow-xl px-4 py-2 flex items-center gap-3 border border-brand-gold/20 backdrop-blur-lg">
        {/* Live Indicator */}
        <div className="relative">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        </div>

        {/* Icon */}
        <div className="bg-brand-gold/10 rounded-full p-1.5">
          <Eye className="w-4 h-4 text-brand-gold" />
        </div>

        {/* Count */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            {visitorCount}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            visiteurs en ligne
          </span>
        </div>

        {/* Trend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center text-green-500 text-xs"
        >
          <TrendingUp className="w-3 h-3" />
          <span className="ml-0.5">+12%</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
