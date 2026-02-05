import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Marie D.',
    role: 'CEO TechStart',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    content: 'Transformation complète de notre marque. NexaMarketing a dépassé toutes nos attentes avec une stratégie digitale innovante qui a triplé notre présence en ligne en seulement 6 mois.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Jean L.',
    role: 'Directeur Marketing',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    content: 'Résultats dépassant toutes nos attentes. L\'équipe est professionnelle, créative et toujours à l\'écoute. Notre ROI a augmenté de 250% depuis le début de notre collaboration.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophie M.',
    role: 'Fondatrice EcoVille',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    content: 'Équipe créative et professionnelle. Ils ont su comprendre notre vision et la traduire en une identité visuelle forte. Je recommande vivement leurs services.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Pierre T.',
    role: 'PDG GlobalNet',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    content: 'Une agence exceptionnelle qui allie créativité et performance. Notre stratégie SEO nous a propulsés en première page de Google sur nos mots-clés principaux.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const navigate = (newDirection: number) => {
    setDirection(newDirection);
    setActiveIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % testimonials.length;
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction < 0 ? 45 : -45,
    }),
  };

  return (
    <section className="relative py-24 bg-muted/30 dark:bg-brand-purple/10 overflow-hidden">
      {/* Background Quote */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <Quote className="w-96 h-96 text-brand-gold/5" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block px-4 py-1 bg-brand-gold/10 rounded-full text-brand-gold text-sm font-medium mb-4"
          >
            Témoignages
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Ce Que Disent Nos <span className="gradient-text">Clients</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full" />
        </motion.div>

        {/* 3D Carousel */}
        <div className="relative" style={{ perspective: '1000px' }}>
          <div className="relative h-[400px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  rotateY: { duration: 0.5 },
                }}
                className="absolute w-full max-w-2xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="bg-card dark:bg-brand-purple/30 rounded-3xl p-8 md:p-12 shadow-2xl border border-border dark:border-brand-gold/10">
                  {/* Quote Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                    className="absolute -top-6 left-8 w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Quote className="w-6 h-6 text-brand-purple" />
                  </motion.div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-6 justify-center">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-brand-gold text-brand-gold" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Content */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-foreground text-center mb-8 leading-relaxed"
                  >
                    "{testimonials[activeIndex].content}"
                  </motion.p>

                  {/* Author */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-center gap-4"
                  >
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-brand-gold"
                    />
                    <div className="text-center">
                      <div className="font-display font-bold text-foreground">
                        {testimonials[activeIndex].name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonials[activeIndex].role}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(-1)}
              className="w-12 h-12 rounded-full bg-card dark:bg-brand-purple/30 border border-border dark:border-brand-gold/20 flex items-center justify-center hover:bg-brand-gold/10 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-brand-gold w-8'
                      : 'bg-border dark:bg-brand-gold/30 hover:bg-brand-gold/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(1)}
              className="w-12 h-12 rounded-full bg-card dark:bg-brand-purple/30 border border-border dark:border-brand-gold/20 flex items-center justify-center hover:bg-brand-gold/10 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
