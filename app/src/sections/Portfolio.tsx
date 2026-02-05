import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Campagne TechStart',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    color: 'from-blue-500 to-cyan-500',
    stats: { views: '12.5K', engagement: '8.2%' },
  },
  {
    id: 2,
    title: 'Plateforme EcoVille',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=800&fit=crop',
    color: 'from-green-500 to-emerald-500',
    stats: { views: '8.3K', engagement: '6.5%' },
  },
  {
    id: 3,
    title: 'Lancement Fusion',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
    color: 'from-purple-500 to-violet-500',
    stats: { views: '15.2K', engagement: '9.1%' },
  },
  {
    id: 4,
    title: 'Identité ArtisanPro',
    category: 'Créatif',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=800&fit=crop',
    color: 'from-orange-500 to-amber-500',
    stats: { views: '6.8K', engagement: '7.3%' },
  },
  {
    id: 5,
    title: 'Stratégie GlobalNet',
    category: 'Digital',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop',
    color: 'from-pink-500 to-rose-500',
    stats: { views: '11.1K', engagement: '8.8%' },
  },
  {
    id: 6,
    title: 'Rénovation UrbanSpace',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop',
    color: 'from-red-500 to-pink-500',
    stats: { views: '9.7K', engagement: '7.9%' },
  },
  {
    id: 7,
    title: 'App Mobile FitLife',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=600&fit=crop',
    color: 'from-teal-500 to-cyan-500',
    stats: { views: '18.3K', engagement: '10.2%' },
  },
  {
    id: 8,
    title: 'Campagne LuxeMode',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop',
    color: 'from-indigo-500 to-purple-500',
    stats: { views: '22.1K', engagement: '11.5%' },
  },
  {
    id: 9,
    title: 'Rebrand FoodExpress',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop',
    color: 'from-yellow-500 to-orange-500',
    stats: { views: '14.7K', engagement: '8.9%' },
  },
];

const categories = ['Tous', ...Array.from(new Set(projects.map(p => p.category)))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block px-4 py-1 bg-brand-gold/10 rounded-full text-brand-gold text-sm font-medium mb-4"
          >
            Nos Réalisations
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Notre <span className="gradient-text">Portfolio</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full mb-4" />
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos projets les plus récents et laissez-vous inspirer.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-brand-gold text-brand-purple shadow-glow'
                  : 'bg-card dark:bg-brand-purple/30 text-foreground hover:bg-brand-gold/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid - Masonry Style */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredProject === project.id ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90`}
                  />
                  
                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: hoveredProject === project.id ? 1 : 0,
                      y: hoveredProject === project.id ? 0 : 20,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex flex-col justify-end p-6"
                  >
                    <span className="text-white/80 text-sm font-medium mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                      {project.title}
                    </h3>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1 text-white/80 text-sm">
                        <Eye className="w-4 h-4" />
                        <span>{project.stats.views}</span>
                      </div>
                      <div className="flex items-center gap-1 text-white/80 text-sm">
                        <span>Engagement: {project.stats.engagement}</span>
                      </div>
                    </div>
                    
                    {/* CTA */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-white font-medium"
                    >
                      <span>Voir le projet</span>
                      <ExternalLink className="w-4 h-4" />
                    </motion.button>
                  </motion.div>

                  {/* Border Glow */}
                  <motion.div
                    animate={{
                      opacity: hoveredProject === project.id ? 1 : 0,
                    }}
                    className="absolute inset-0 border-4 border-brand-gold rounded-2xl pointer-events-none"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Voir Tous les Projets
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
