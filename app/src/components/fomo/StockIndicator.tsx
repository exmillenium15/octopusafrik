import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, AlertTriangle, ShoppingCart } from 'lucide-react';

interface StockIndicatorProps {
  initialStock?: number;
  productName?: string;
}

export default function StockIndicator({ 
  initialStock = 12,
  productName = "places disponibles ce mois"
}: StockIndicatorProps) {
  const [stock, setStock] = useState(initialStock);
  const [recentPurchases, setRecentPurchases] = useState(3);

  useEffect(() => {
    // Simulate stock decreasing
    const interval = setInterval(() => {
      if (Math.random() > 0.7 && stock > 3) {
        setStock((prev) => prev - 1);
        setRecentPurchases((prev) => prev + 1);
        
        // Reset recent purchases counter after 5 seconds
        setTimeout(() => {
          setRecentPurchases((prev) => Math.max(0, prev - 1));
        }, 5000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [stock]);

  const getStockColor = () => {
    if (stock <= 5) return 'text-red-500';
    if (stock <= 10) return 'text-orange-500';
    return 'text-green-500';
  };

  const getStockMessage = () => {
    if (stock <= 5) return 'Stock critique !';
    if (stock <= 10) return 'Stock limité';
    return 'En stock';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-brand-purple-light rounded-xl shadow-lg p-4 border border-brand-gold/20"
    >
      <div className="flex items-center gap-4">
        {/* Stock Icon */}
        <div className={`p-3 rounded-full ${stock <= 5 ? 'bg-red-100 dark:bg-red-900/30' : 'bg-brand-gold/10'}`}>
          <Package className={`w-6 h-6 ${getStockColor()}`} />
        </div>

        {/* Stock Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`font-bold text-lg ${getStockColor()}`}>
              {stock}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {productName}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: `${(stock / initialStock) * 100}%` }}
              transition={{ duration: 0.5 }}
              className={`h-full rounded-full ${
                stock <= 5 ? 'bg-red-500' : 
                stock <= 10 ? 'bg-orange-500' : 
                'bg-green-500'
              }`}
            />
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className={`text-xs font-medium ${getStockColor()}`}>
              {getStockMessage()}
            </span>
            
            {recentPurchases > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1 text-xs text-orange-500"
              >
                <ShoppingCart className="w-3 h-3" />
                <span>{recentPurchases} réservation(s) récente(s)</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Warning for low stock */}
        {stock <= 5 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="text-red-500"
          >
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
