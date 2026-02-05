import { motion } from 'framer-motion';

interface Shape {
  id: number;
  type: 'circle' | 'ring' | 'blob';
  size: number;
  x: string;
  y: string;
  duration: number;
  delay: number;
  opacity: number;
}

const shapes: Shape[] = [
  { id: 1, type: 'ring', size: 200, x: '10%', y: '20%', duration: 20, delay: 0, opacity: 0.3 },
  { id: 2, type: 'ring', size: 150, x: '80%', y: '60%', duration: 25, delay: 2, opacity: 0.2 },
  { id: 3, type: 'circle', size: 80, x: '70%', y: '15%', duration: 15, delay: 1, opacity: 0.4 },
  { id: 4, type: 'circle', size: 120, x: '20%', y: '70%', duration: 18, delay: 3, opacity: 0.25 },
  { id: 5, type: 'blob', size: 180, x: '85%', y: '80%', duration: 22, delay: 0.5, opacity: 0.2 },
  { id: 6, type: 'ring', size: 100, x: '50%', y: '40%', duration: 30, delay: 1.5, opacity: 0.15 },
];

export default function FloatingShapes() {
  const renderShape = (shape: Shape) => {
    const baseClasses = "absolute pointer-events-none";
    
    switch (shape.type) {
      case 'ring':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses} border-2 border-brand-gold/30 rounded-full`}
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
              opacity: shape.opacity,
            }}
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: {
                duration: shape.duration,
                repeat: Infinity,
                ease: 'linear',
              },
              scale: {
                duration: shape.duration / 2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
              delay: shape.delay,
            }}
          />
        );
      
      case 'circle':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses} bg-gradient-to-br from-brand-gold/20 to-brand-purple/20 rounded-full blur-xl`}
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
              opacity: shape.opacity,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: shape.delay,
            }}
          />
        );
      
      case 'blob':
        return (
          <motion.div
            key={shape.id}
            className={`${baseClasses} bg-gradient-to-br from-brand-purple-light/30 to-brand-gold/20`}
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
              opacity: shape.opacity,
              borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
              filter: 'blur(20px)',
            }}
            animate={{
              borderRadius: [
                '60% 40% 30% 70% / 60% 30% 70% 40%',
                '30% 60% 70% 40% / 50% 60% 30% 60%',
                '60% 40% 30% 70% / 60% 30% 70% 40%',
              ],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: shape.delay,
            }}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(renderShape)}
    </div>
  );
}
