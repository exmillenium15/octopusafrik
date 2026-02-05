import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import StockIndicator from '../components/fomo/StockIndicator';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresse',
    content: '123 Avenue des Champs-Élysées, 75008 Paris',
  },
  {
    icon: Phone,
    title: 'Téléphone',
    content: '+33 1 23 45 67 89',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@octopusafrik.com',
  },
  {
    icon: Clock,
    title: 'Horaires',
    content: 'Lun - Ven: 9h00 - 18h00',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-purple via-brand-purple-light to-brand-purple">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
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
            Contact
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            Contactez-<span className="gradient-text">Nous</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark mx-auto rounded-full mb-4" />
          
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Prêt à démarrer votre projet ? Discutons de vos objectifs et créons quelque chose d'extraordinaire ensemble.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <CheckCircle className="w-20 h-20 text-green-400 mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    Message Envoyé !
                  </h3>
                  <p className="text-white/70 text-center">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: 'name', label: 'Nom', type: 'text', placeholder: 'Votre nom' },
                      { name: 'email', label: 'Email', type: 'email', placeholder: 'votre@email.com' },
                      { name: 'phone', label: 'Téléphone', type: 'tel', placeholder: '+33 1 23 45 67 89' },
                      { name: 'subject', label: 'Sujet', type: 'text', placeholder: 'Sujet de votre message' },
                    ].map((field, index) => (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="relative"
                      >
                        <label className="block text-sm font-medium text-white/80 mb-2">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={handleChange}
                          onFocus={() => setFocusedField(field.name)}
                          onBlur={() => setFocusedField(null)}
                          placeholder={field.placeholder}
                          className={`w-full px-4 py-3 bg-white/5 border-2 rounded-xl text-white placeholder-white/30 transition-all duration-300 ${
                            focusedField === field.name
                              ? 'border-brand-gold shadow-glow'
                              : 'border-white/10 hover:border-white/20'
                          }`}
                          required
                        />
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="relative"
                  >
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Décrivez votre projet..."
                      rows={5}
                      className={`w-full px-4 py-3 bg-white/5 border-2 rounded-xl text-white placeholder-white/30 transition-all duration-300 resize-none ${
                        focusedField === 'message'
                          ? 'border-brand-gold shadow-glow'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                      required
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <span>Envoyer le Message</span>
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Stock Indicator */}
            <StockIndicator
              initialStock={8}
              productName="places disponibles ce mois"
            />

            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-brand-gold/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white/60">{info.title}</h4>
                  <p className="text-white font-medium">{info.content}</p>
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="relative h-48 rounded-xl overflow-hidden border border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple-light to-brand-purple flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-brand-gold mx-auto mb-2" />
                  <p className="text-white font-medium">Paris, France</p>
                  <p className="text-white/60 text-sm">Disponible partout dans le monde</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
