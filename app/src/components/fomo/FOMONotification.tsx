import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, MapPin, Clock } from 'lucide-react';

interface Notification {
  id: number;
  name: string;
  location: string;
  action: string;
  time: string;
  avatar: string;
}

const notificationData: Notification[] = [
  { id: 1, name: 'Marie L.', location: 'Paris, France', action: 'a souscrit au pack Premium', time: 'À l\'instant', avatar: 'ML' },
  { id: 2, name: 'Jean D.', location: 'Lyon, France', action: 'vient de demander un devis', time: 'Il y a 2 min', avatar: 'JD' },
  { id: 3, name: 'Sophie K.', location: 'Marseille, France', action: 'a rejoint la newsletter', time: 'Il y a 5 min', avatar: 'SK' },
  { id: 4, name: 'Pierre M.', location: 'Bordeaux, France', action: 'a consulté nos services', time: 'Il y a 8 min', avatar: 'PM' },
  { id: 5, name: 'Emma R.', location: 'Nantes, France', action: 'a téléchargé notre guide', time: 'Il y a 12 min', avatar: 'ER' },
  { id: 6, name: 'Lucas B.', location: 'Toulouse, France', action: 'a souscrit au pack Pro', time: 'Il y a 15 min', avatar: 'LB' },
  { id: 7, name: 'Camille T.', location: 'Lille, France', action: 'vient de nous contacter', time: 'Il y a 18 min', avatar: 'CT' },
  { id: 8, name: 'Thomas N.', location: 'Strasbourg, France', action: 'a rejoint notre communauté', time: 'Il y a 20 min', avatar: 'TN' },
];

export default function FOMONotification() {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const showNotification = useCallback(() => {
    const randomNotification = notificationData[Math.floor(Math.random() * notificationData.length)];
    setCurrentNotification(randomNotification);
    setIsVisible(true);

    setTimeout(() => {
      setIsVisible(false);
    }, 5000);
  }, []);

  useEffect(() => {
    // Show first notification after 3 seconds
    const initialTimeout = setTimeout(() => {
      showNotification();
    }, 3000);

    // Show notifications every 10 seconds
    const interval = setInterval(() => {
      if (!isVisible) {
        showNotification();
      }
    }, 10000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [isVisible, showNotification]);

  return (
    <AnimatePresence>
      {isVisible && currentNotification && (
        <motion.div
          initial={{ x: 400, opacity: 0, scale: 0.8 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: 400, opacity: 0, scale: 0.8 }}
          transition={{ 
            type: 'spring', 
            stiffness: 300, 
            damping: 25,
            duration: 0.5 
          }}
          className="fixed bottom-4 right-4 z-[100] max-w-sm"
        >
          <div className="bg-white dark:bg-brand-purple-light rounded-xl shadow-2xl p-4 border border-brand-gold/20 backdrop-blur-lg">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center text-brand-purple font-bold text-sm shadow-lg">
                {currentNotification.avatar}
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <User className="w-3 h-3" />
                  <span className="truncate">{currentNotification.name}</span>
                  <span className="text-brand-gold">•</span>
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">{currentNotification.location}</span>
                </div>
                
                <p className="text-sm font-medium text-gray-900 dark:text-white leading-tight">
                  {currentNotification.action}
                </p>
                
                <div className="flex items-center gap-1 mt-2 text-xs text-brand-gold">
                  <Clock className="w-3 h-3" />
                  <span>{currentNotification.time}</span>
                </div>
              </div>

              {/* Live Indicator */}
              <div className="flex-shrink-0">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-dark"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
