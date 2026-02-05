import { motion } from 'framer-motion';
import { 
  Target, 
  Palette, 
  Code, 
  Share2, 
  BarChart3, 
  FileText,
  ArrowUpRight
} from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Stratégie Marketing',
    description: 'Plans stratégiques sur mesure alignés sur vos objectifs commerciaux pour maximiser votre ROI.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Palette,
    title: 'Design Créatif',
    description: 'Designs captivants qui résonnent avec votre audience et renforcent votre identité de marque.',
    color: 'from-purple-500 to-violet-500',
  },
  {
    icon: Code,
    title: 'Développement Web',
    description: 'Sites web performants et expériences digitales qui convertissent vos visiteurs en clients.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Share2,
    title: 'Médias Sociaux',
    description: 'Engagement authentique et croissance communautaire sur toutes les plateformes sociales.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'SEO & Analytics',
    description: 'Visibilité accrue et décisions basées sur les données pour dominer les résultats de recherche.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description: 'Contenus qui éduquent, inspirent et convertissent votre audience cible.',
    color: 'from-red-500 to-pink-500',
  },
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      rotateY: -90,
    },
    visible: {
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="services" className="relative py-24 bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Nos Expertises
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Nos <span className="gradient-text">Services</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full mb-4" />
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des solutions complètes pour propulser votre marque et atteindre vos objectifs commerciaux.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{ perspective: '1000px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03, 
                rotateX: 5, 
                rotateY: -5,
                transition: { duration: 0.3 }
              }}
              className="group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative bg-card dark:bg-brand-purple/30 rounded-2xl p-8 border border-border dark:border-brand-gold/10 backdrop-blur-sm overflow-hidden transition-all duration-400 group-hover:border-brand-gold/30 group-hover:shadow-card h-full">
                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5`} />
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-brand-gold transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-brand-gold font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>En savoir plus</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                  <div className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-br ${service.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
