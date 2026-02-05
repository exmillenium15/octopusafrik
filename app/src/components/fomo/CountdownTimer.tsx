import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate?: Date;
  title?: string;
  subtitle?: string;
  discount?: string;
}

export default function CountdownTimer({ 
  targetDate,
  title = "Offre Limitée",
  subtitle = "Profitez de notre promotion exclusive",
  discount = "-30%"
}: CountdownTimerProps) {
  // Set default target to 3 days from now if not provided
  const [target] = useState(() => {
    if (targetDate) return targetDate;
    const date = new Date();
    date.setDate(date.getDate() + 3);
    date.setHours(23, 59, 59, 999);
    return date;
  });

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = target.getTime() - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
        setIsUrgent(days === 0 && hours < 6);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [target]);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ scale: 1.1, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`relative ${isUrgent ? 'animate-countdown-pulse' : ''}`}
      >
        <div className="countdown-digit">
          {formatNumber(value)}
        </div>
      </motion.div>
      <span className="text-xs mt-2 text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-br from-white to-gray-50 dark:from-brand-purple dark:to-brand-purple-light rounded-2xl p-6 shadow-2xl border border-brand-gold/30 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-brand-purple-light/20 rounded-full blur-3xl" />
      </div>

      {/* Urgency Banner */}
      {isUrgent && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="absolute top-0 left-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg flex items-center gap-1"
        >
          <Flame className="w-3 h-3" />
          URGENT
        </motion.div>
      )}

      {/* Discount Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
        className="absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg transform rotate-12"
      >
        {discount}
      </motion.div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-brand-gold" />
            <h3 className="text-xl font-display font-bold text-brand-purple dark:text-white">
              {title}
            </h3>
            <Zap className="w-5 h-5 text-brand-gold" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {subtitle}
          </p>
        </div>

        {/* Timer */}
        <div className="flex justify-center gap-3 md:gap-4 mb-6">
          <TimeUnit value={timeLeft.days} label="Jours" />
          <span className="text-2xl md:text-4xl font-bold text-brand-gold self-start mt-3">:</span>
          <TimeUnit value={timeLeft.hours} label="Heures" />
          <span className="text-2xl md:text-4xl font-bold text-brand-gold self-start mt-3">:</span>
          <TimeUnit value={timeLeft.minutes} label="Min" />
          <span className="text-2xl md:text-4xl font-bold text-brand-gold self-start mt-3">:</span>
          <TimeUnit value={timeLeft.seconds} label="Sec" />
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <span>En Profiter Maintenant</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            →
          </motion.span>
        </motion.button>

        {/* Social Proof */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-purple to-brand-purple-light border-2 border-white dark:border-brand-purple flex items-center justify-center text-[8px] text-white font-bold"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <span>+127 personnes ont déjà profité de cette offre</span>
        </div>
      </div>
    </motion.div>
  );
}
