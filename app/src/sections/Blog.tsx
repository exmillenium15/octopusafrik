import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Les 10 tendances marketing à surveiller en 2024',
    excerpt: 'Découvrez les stratégies émergentes qui transformeront le paysage digital cette année, de l\'IA générative aux expériences immersives.',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop',
    category: 'Tendances',
    author: 'Sarah N.',
    date: '15 Jan 2024',
    readTime: '5 min',
    featured: true,
  },
  {
    id: 2,
    title: 'Comment optimiser votre SEO local',
    excerpt: 'Guide complet pour améliorer votre visibilité dans les recherches locales et attirer plus de clients près de chez vous.',
    image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?w=600&h=400&fit=crop',
    category: 'SEO',
    author: 'Michael T.',
    date: '12 Jan 2024',
    readTime: '8 min',
    featured: false,
  },
  {
    id: 3,
    title: 'L\'art du storytelling de marque',
    excerpt: 'Apprenez à créer des récits captivants qui résonnent avec votre audience et renforcent votre identité de marque.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    category: 'Branding',
    author: 'Alexandre K.',
    date: '8 Jan 2024',
    readTime: '6 min',
    featured: false,
  },
  {
    id: 4,
    title: 'Instagram Reels : Le guide complet',
    excerpt: 'Tout ce que vous devez savoir pour créer des Reels viraux et augmenter votre engagement sur Instagram.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
    category: 'Social Media',
    author: 'Emma R.',
    date: '5 Jan 2024',
    readTime: '7 min',
    featured: false,
  },
  {
    id: 5,
    title: 'Email marketing : 5 stratégies gagnantes',
    excerpt: 'Découvrez comment augmenter vos taux d\'ouverture et de conversion avec ces techniques éprouvées.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    category: 'Email',
    author: 'Sarah N.',
    date: '2 Jan 2024',
    readTime: '4 min',
    featured: false,
  },
  {
    id: 6,
    title: 'Analytics : Mesurer ce qui compte vraiment',
    excerpt: 'Identifiez les KPIs essentiels pour votre entreprise et apprenez à les interpréter correctement.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    category: 'Analytics',
    author: 'Michael T.',
    date: '28 Déc 2023',
    readTime: '9 min',
    featured: false,
  },
];

export default function Blog() {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="relative py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Notre Blog
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Derniers <span className="gradient-text">Articles</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full mb-4" />
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos insights, conseils et stratégies pour propulser votre marketing digital.
          </p>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="group relative bg-card dark:bg-brand-purple/20 rounded-3xl overflow-hidden border border-border dark:border-brand-gold/10 hover:border-brand-gold/30 transition-all">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <motion.img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-brand-gold text-brand-purple text-xs font-bold rounded-full">
                      À la une
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="px-3 py-1 bg-brand-gold/10 text-brand-gold rounded-full text-xs font-medium">
                      {featuredPost.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4 group-hover:text-brand-gold transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center text-brand-purple text-xs font-bold">
                        {featuredPost.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-muted-foreground">{featuredPost.author}</span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-brand-gold font-medium"
                    >
                      <span>Lire l'article</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              className="group"
            >
              <div className="relative bg-card dark:bg-brand-purple/20 rounded-2xl overflow-hidden border border-border dark:border-brand-gold/10 hover:border-brand-gold/30 hover:shadow-card transition-all h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-brand-purple/80 backdrop-blur-sm text-brand-gold text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-display font-bold text-foreground mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border dark:border-brand-gold/10">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-brand-gold" />
                      <span className="text-xs text-muted-foreground">{post.author}</span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-brand-gold"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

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
            Voir Tous les Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
