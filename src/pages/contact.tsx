import { motion } from 'framer-motion'
import { MessageCircle, Instagram, Clock, MapPin } from 'lucide-react'
import { FaFacebook } from 'react-icons/fa'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useLanguage } from '@/lib/language-context'

export default function ContactPage() {
  const { t } = useLanguage()

  const channels = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'WhatsApp',
      desc: 'Réponse rapide 7j/7',
      value: '+212 710 618 485',
      href: 'https://wa.me/212710618485?text=' + encodeURIComponent('Bonjour AF PARFUM, j\'ai une question...'),
      cta: 'Envoyer un message',
      style: 'primary',
    },
    {
      icon: <Instagram className="w-8 h-8" />,
      title: 'Instagram',
      desc: 'Suivez nos nouveautés',
      value: '@af_p4rfum',
      href: 'https://instagram.com/af_p4rfum',
      cta: 'Voir notre profil',
      style: 'secondary',
    },
    {
      icon: <FaFacebook className="w-8 h-8" />,
      title: 'Facebook',
      desc: 'Rejoignez notre communauté',
      value: 'AF PARFUM',
      href: 'https://www.facebook.com/share/1CpVqrER9K/',
      cta: 'Voir la page',
      style: 'secondary',
    },
  ]

  const faqs = [
    {
      q: 'Combien de temps dure la livraison ?',
      a: '24h à Agadir, 2-5 jours pour le reste du Maroc.'
    },
    {
      q: 'Comment est effectué le paiement ?',
      a: 'Uniquement à la livraison (cash). Aucun paiement en ligne requis.'
    },
    {
      q: 'Puis-je retourner ma commande ?',
      a: 'Oui, si le produit est défectueux ou incorrect, contactez-nous dans les 48h suivant la réception.'
    },
    {
      q: 'Les parfums sont-ils des contrefaçons ?',
      a: 'Non. Ce sont des fragrances inspirées, de haute qualité. Les noms servent uniquement à comparer les familles olfactives.'
    },
    {
      q: 'Comment choisir un pack ?',
      a: 'Rendez-vous sur la page Offres, choisissez votre bundle, sélectionnez vos fragrances et confirmez via WhatsApp.'
    },
  ]

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
              AF PARFUM
            </span>
            <h1 className="text-3xl md:text-4xl font-serif text-black mb-4 tracking-wide">
              {t('contactTitle')}
            </h1>
            <div className="section-divider" />
            <p className="text-gray-400 mt-5 max-w-sm mx-auto text-sm">
              Notre équipe est disponible 7 jours sur 7 pour répondre à toutes vos questions.
            </p>
          </div>

          {/* Contact channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            {channels.map((channel, index) => (
              <motion.a
                key={channel.title}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`flex flex-col items-center text-center p-7 rounded-lg transition-all duration-300 hover:scale-[1.02] ${
                  channel.style === 'primary'
                    ? 'bg-black text-white'
                    : 'bg-gray-50 border border-gray-100 hover:border-gray-300 text-black'
                }`}
              >
                <div className={`mb-4 ${channel.style === 'primary' ? 'text-green-400' : channel.title === 'Facebook' ? 'text-[#1877F2]' : 'text-black'}`}>
                  {channel.icon}
                </div>
                <h2 className={`text-lg font-serif mb-1 ${channel.style === 'primary' ? 'text-white' : 'text-black'}`}>
                  {channel.title}
                </h2>
                <p className="text-xs mb-2 text-gray-400">{channel.desc}</p>
                <p className={`text-sm font-semibold mb-5 ${channel.style === 'primary' ? 'text-white' : 'text-black'}`}>
                  {channel.value}
                </p>
                <span className={`inline-block px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  channel.style === 'primary'
                    ? 'bg-white text-black hover:bg-gray-100'
                    : 'bg-black text-white hover:bg-gray-900'
                }`}>
                  {channel.cta}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
            <div className="flex items-start gap-4 bg-gray-50 rounded-lg p-5">
              <Clock className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-black mb-1">Horaires</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Lundi – Samedi : 9h – 21h<br />
                  Dimanche : 10h – 18h
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-gray-50 rounded-lg p-5">
              <MapPin className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-black mb-1">Localisation</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Agadir, Maroc<br />
                  Livraison dans tout le Maroc
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-serif text-black text-center mb-8 tracking-wide">
              Questions fréquentes
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-lg p-5 black-border-glow"
                >
                  <h3 className="text-sm font-semibold text-black mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
