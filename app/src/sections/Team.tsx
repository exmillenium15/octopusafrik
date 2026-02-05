import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const teamMembers = [
  {
    name: 'Alexandre K.',
    role: 'Directeur Créatif',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop',
    bio: '10 ans d\'expérience en design stratégique',
    social: { linkedin: '#', twitter: '#', email: 'alex@nexamarketing.com' },
  },
  {
    name: 'Sarah N.',
    role: 'Stratège Marketing',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    bio: 'Experte en croissance digitale',
    social: { linkedin: '#', twitter: '#', email: 'sarah@nexamarketing.com' },
  },
  {
    name: 'Michael T.',
    role: 'Développeur Lead',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
    bio: 'Spécialiste en solutions web innovantes',
    social: { linkedin: '#', twitter: '#', email: 'michael@nexamarketing.com' },
  },
  {
    name: 'Emma R.',
    role: 'Designer UX/UI',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop',
    bio: 'Passionnée par l\'expérience utilisateur',
    social: { linkedin: '#', twitter: '#', email: 'emma@nexamarketing.com' },
  },
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 bg-background overflow-hidden">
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
            Notre Équipe
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Des <span className="gradient-text">Experts</span> Passionnés
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full mb-4" />
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une équipe dédiée à votre succès, combinant créativité et expertise technique.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="relative">
                {/* Image Container */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden rounded-2xl mb-4"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <motion.img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  
                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-brand-purple via-brand-purple/50 to-transparent"
                  />
                  
                  {/* Social Icons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-0 right-0 flex justify-center gap-3"
                  >
                    {[
                      { icon: Linkedin, href: member.social.linkedin },
                      { icon: Twitter, href: member.social.twitter },
                      { icon: Mail, href: `mailto:${member.social.email}` },
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.href}
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ scale: 1.2 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-purple transition-colors"
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </motion.div>
                </motion.div>

                {/* Info */}
                <div className="text-center">
                  <motion.h3
                    className="text-xl font-display font-bold text-foreground group-hover:text-brand-gold transition-colors"
                  >
                    {member.name}
                  </motion.h3>
                  <p className="text-brand-gold font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
